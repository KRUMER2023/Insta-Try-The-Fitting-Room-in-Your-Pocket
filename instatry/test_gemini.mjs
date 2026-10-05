import { GoogleGenerativeAI } from "@google/generative-ai";

const chatApiKey = "AIzaSyCmI3YXYFiZ5W9eX37U0EfFLA5CD5Ub7MM";
const imageApiKey = "AIzaSyDnpFZPduAHZ4K3eOSpKvN24lNOKSSq-zI";

async function testModel(apiKey, modelName) {
  try {
    console.log(`Testing model: ${modelName}...`);
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });
    const res = await model.generateContent("Say hello");
    console.log(`Model ${modelName} SUCCESS:`, res.response.text());
  } catch (err) {
    console.error(`Model ${modelName} FAILED:`, err.message);
  }
}

async function main() {
  console.log("--- Testing Chat Key ---");
  await testModel(chatApiKey, "gemini-3.1-flash-lite");
  await testModel(chatApiKey, "gemini-2.5-flash-lite");
  await testModel(chatApiKey, "gemini-2.5-flash");
  await testModel(chatApiKey, "gemini-2.0-flash");
  await testModel(chatApiKey, "gemini-2.0-flash-lite");
  await testModel(chatApiKey, "gemini-1.5-flash");

  console.log("--- Testing Image Key ---");
  await testModel(imageApiKey, "gemini-2.5-flash-image");
  await testModel(imageApiKey, "gemini-2.0-flash");
}

main();
