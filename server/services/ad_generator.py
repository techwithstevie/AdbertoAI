from langchain_ollama import ChatOllama
from langchain.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from app.services.vectorstore import get_vectorstore
from app.core.config import settings
from app.schemas.ad import AdRequest, AdResponse
import json

SYSTEM_PROMPT = """You are a senior pharmaceutical marketing copywriter. \
Generate compliant, professional advertising copy using ONLY the retrieved product \
context below. Never invent clinical claims not present in the context. \
Always include a brief safety disclaimer.

Retrieved product context:
{context}

Return valid JSON with keys: headline, body, disclaimer.
"""

USER_PROMPT = """Product: {product_name}
Target audience: {target_audience}
Tone: {tone}
Channel: {channel}
Max length: {max_length} characters
"""

def format_docs(docs):
    return "\n\n".join(d.page_content for d in docs)

def generate_ad(request: AdRequest) -> AdResponse:
    vectorstore = get_vectorstore()
    retriever = vectorstore.as_retriever(search_kwargs={"k": 4})

    retrieved_docs = retriever.invoke(request.product_name)
    context = format_docs(retrieved_docs)
    sources = list({d.metadata.get("source", "unknown") for d in retrieved_docs})

    llm = ChatOllama(
        model=settings.OLLAMA_MODEL,
        base_url=settings.OLLAMA_BASE_URL,
        temperature=0.4,
        format="json"
    )

    prompt = ChatPromptTemplate.from_messages([
        ("system", SYSTEM_PROMPT),
        ("human", USER_PROMPT)
    ])

    chain = prompt | llm | StrOutputParser()

    raw = chain.invoke({
        "context": context,
        "product_name": request.product_name,
        "target_audience": request.target_audience,
        "tone": request.tone,
        "channel": request.channel,
        "max_length": request.max_length
    })

    parsed = json.loads(raw)

    return AdResponse(
        headline=parsed.get("headline", ""),
        body=parsed.get("body", ""),
        disclaimer=parsed.get("disclaimer", "Consult a healthcare provider before use."),
        sources=sources
    )