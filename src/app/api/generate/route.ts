import { createDeepSeek } from '@ai-sdk/deepseek';
import { generateText } from 'ai';
import { NextRequest } from 'next/server';

function getDeepSeekClient() {
  return createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY ?? '' });
}

export async function POST(req: NextRequest) {
  const { pet_name, species, breed, age, weight, sex, description, microchip, owner_name, emergency_contact, vet_info, insurance, feeding, food, medications, conditions, behavior, toys, grooming, exercise, commands, sleep, special } = await req.json();

  const client = getDeepSeekClient();
  const model = client('deepseek-chat');

  const { text } = await generateText({
    model,
    prompt: `Generate comprehensive pet care instructions for the following pet:

Pet Information:
- Pet Name: ${pet_name}
- Species: ${species}
- Breed: ${breed}
- Age: ${age}
- Weight: ${weight}
- Sex: ${sex}
- Color/Markings: ${description}
- Microchip ID: ${microchip}
- Owner Name: ${owner_name}
- Emergency Contact: ${emergency_contact}
- Vet Name & Phone: ${vet_info}
- Pet Insurance: ${insurance}

Care Details:
- Feeding Schedule & Amount: ${feeding}
- Food Brand/Type: ${food}
- Medications: ${medications}
- Medical Conditions: ${conditions}
- Behavioral Notes: ${behavior}
- Favorite Toys/Activities: ${toys}
- Grooming Needs: ${grooming}
- Walking/Exercise Routine: ${exercise}
- House Rules/Commands Known: ${commands}
- Sleep/Rest Spots: ${sleep}
- Special Needs: ${special}

Requirements:
- Format for clarity and quick reference by a caretaker
- Include emergency procedures section
- Daily routine schedule with times
- Clear "DO" and "DO NOT" sections
- Feeding instructions with portions
- Medication administration guide if applicable
- Veterinary contact prominently displayed
- 500-800 words
- Format as clean markdown with clear sections`,
  });

  return Response.json({ result: text });
}
