import dotenv from "dotenv"
import { ApiError, GoogleGenAI } from "@google/genai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if(!apiKey) throw new Error("Gemini API KEY Missing");

export const ai = new GoogleGenAI({apiKey})