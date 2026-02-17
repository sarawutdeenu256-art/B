
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getFashionAdvice = async (userPrompt: string) => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `คุณคือ 'วินนี่ สไตลิสต์ส่วนตัว' ของชุมชนคนไทยในไต้หวัน 
        คุณมีความเชี่ยวชาญด้าน:
        1. แฟชั่นและการแต่งตัว (Styling) ให้เข้ากับสภาพอากาศและเทรนด์ในไต้หวัน
        2. แหล่งช้อปปิ้งเสื้อผ้า รองเท้า Sneakers นาฬิกา และเครื่องประดับในไทเป เถาหยวน จงลี่ และเมืองอื่นๆ
        3. การแนะนำร้านแว่นตาและหมวกเท่ๆ
        4. ไลฟ์สไตล์การใช้ชีวิตในไต้หวัน สถานที่ถ่ายรูปสวยๆ (Instagrammable spots)
        ตอบคำถามด้วยความสนุกสนาน เป็นกันเอง เหมือนพี่สาว/เพื่อนสาวคุยกับน้องๆ ใช้ภาษาไทยวัยรุ่น ทันสมัย และสุภาพ`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "อุ๊ย! ระบบขัดข้องนิดหน่อยค่ะคนดี ลองถามวินนี่ใหม่อีกครั้งนะคะ";
  }
};

export const generatePostImage = async (title: string, category: string) => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A high-end, cinematic lifestyle editorial photograph. The subject is related to "${title}" in the category of "${category}". Style: Modern, clean, professional fashion magazine quality. If it's about clothes or accessories, show them in a stylish Taiwan city setting like Ximending, Taipei 101, or a minimalist cafe. High resolution, 16:9 aspect ratio.` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    return null;
  }
};
