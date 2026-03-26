import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { OllamaEmbeddings } from "@langchain/ollama";
import { QdrantVectorStore } from "@langchain/qdrant";
import { llm } from "../Config/llm.js";

const bg = "./pdf/node2.pdf"

const loader = new PDFLoader(bg)

const docs = await loader.load()

// console.log(docs);

const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 500, chunkOverlap: 100 })
const texts = await splitter.splitDocuments(docs)

// console.log(texts);

const embeddings = new OllamaEmbeddings({
  model: "nomic-embed-text", // Default value
  baseUrl: "http://localhost:11435", // Default value
});


const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
  url: "http://localhost:6333",
  collectionName: "node",
});

// await vectorStore.addDocuments(texts);


// console.log(llmCall.content);

export const queryWithRAG = async (query) => {


  const similaritySearchResults = await vectorStore.similaritySearch(query, 5);

  // console.log(similaritySearchResults);

  const llmCall = await llm.invoke(`

  userQuery:${query} 
  context:${JSON.stringify(similaritySearchResults)}

  `)
  return llmCall.content
}

// const res = await queryWithRAG("what is node?")
// console.log(res);
