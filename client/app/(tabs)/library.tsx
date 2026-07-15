import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as DocumentPicker from "expo-document-picker";
import { Ionicons } from "@expo/vector-icons";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Chip } from "../../components/ui/Chip";
import { uploadPdf, DocumentRecord } from "../../services/api";
import { theme } from "../../constants/theme";

export default function LibraryScreen() {
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [uploading, setUploading] = useState(false);

  const pickAndUpload = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;
    const file = result.assets[0];
    setUploading(true);
    try {
      const record = await uploadPdf(file.uri, file.name);
      setDocuments((prev) => [record, ...prev]);
    } finally {
      setUploading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Knowledge Library</Text>
        <Text style={styles.sub}>
          Index product PDFs that ground every generated claim.
        </Text>
      </View>

      <Card style={{ marginHorizontal: theme.space(5), marginBottom: theme.space(4) }}>
        <View style={styles.uploadHeader}>
          <View style={styles.iconBox}>
            <Ionicons name="document-attach-outline" size={22} color={theme.colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.uploadTitle}>Add product dossier</Text>
            <Text style={styles.uploadSub}>PDF · clinical summaries · PI sheets</Text>
          </View>
        </View>
        <Button
          title={uploading ? "Indexing…" : "Upload PDF"}
          onPress={pickAndUpload}
          loading={uploading}
        />
      </Card>

      <Text style={styles.listLabel}>INDEXED DOCUMENTS</Text>

      <FlatList
        data={documents}
        keyExtractor={(item, i) => `${item.filename}-${i}`}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="folder-open-outline" size={36} color={theme.colors.textMuted} />
            <Text style={styles.emptyTitle}>No documents yet</Text>
            <Text style={styles.emptySub}>
              Upload a product PDF to enable grounded ad generation.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Card style={styles.docCard}>
            <View style={styles.docRow}>
              <View style={styles.pdfIcon}>
                <Ionicons name="document-text" size={18} color={theme.colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.docName} numberOfLines={1}>
                  {item.filename}
                </Text>
                <Text style={styles.docMeta}>{item.chunks_indexed} chunks indexed</Text>
              </View>
              <Chip label={item.status.toUpperCase()} tone="green" />
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg },
  header: {
    paddingHorizontal: theme.space(5),
    paddingTop: theme.space(2),
    marginBottom: theme.space(4),
  },
  title: {
    color: theme.colors.text,
    fontFamily: theme.font.bold,
    fontSize: 24,
  },
  sub: {
    marginTop: 6,
    color: theme.colors.textSecondary,
    fontFamily: theme.font.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  uploadHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: theme.space(4),
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: theme.colors.primaryMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  uploadTitle: {
    color: theme.colors.text,
    fontFamily: theme.font.semibold,
    fontSize: 15,
  },
  uploadSub: {
    color: theme.colors.textMuted,
    fontFamily: theme.font.regular,
    fontSize: 12,
    marginTop: 2,
  },
  listLabel: {
    paddingHorizontal: theme.space(5),
    color: theme.colors.textMuted,
    fontFamily: theme.font.semibold,
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: theme.space(3),
  },
  list: {
    paddingHorizontal: theme.space(5),
    paddingBottom: 120,
    gap: 10,
  },
  docCard: { padding: theme.space(4) },
  docRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  pdfIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: theme.colors.primaryMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  docName: {
    color: theme.colors.text,
    fontFamily: theme.font.semibold,
    fontSize: 14,
  },
  docMeta: {
    color: theme.colors.textMuted,
    fontFamily: theme.font.regular,
    fontSize: 12,
    marginTop: 2,
  },
  empty: {
    alignItems: "center",
    paddingVertical: theme.space(12),
    paddingHorizontal: theme.space(6),
  },
  emptyTitle: {
    marginTop: theme.space(3),
    color: theme.colors.text,
    fontFamily: theme.font.semibold,
    fontSize: 16,
  },
  emptySub: {
    marginTop: 6,
    textAlign: "center",
    color: theme.colors.textMuted,
    fontFamily: theme.font.regular,
    fontSize: 13,
    lineHeight: 19,
  },
});