// "use client";

// import { useState } from "react";
// import AIResult from "./AIResult";
// import AIStylistForm from "./AiStylist";

// type StylistFormValues = {
//   occasion: string;
//   style: string;
//   color: string;
//   prompt: string;
// };

// function generateLooks(values: StylistFormValues) {
//   const { occasion, style, color, prompt } = values;

//   return [
//     `For a ${occasion.toLowerCase()}, go for a ${style.toLowerCase()} look using ${color.toLowerCase()} as the dominant tone. A well-tailored senator set or kaftan would give a polished African-luxury feel.`,
//     `Build a second option with structured native wear. Keep it ${color.toLowerCase()} and pair with clean footwear for a confident modern-African look.`,
//     `For something bold, mix ${style.toLowerCase()} with cultural elegance — agbada or a sharp two-piece traditional fit in ${color.toLowerCase()} tones.`,
//     prompt.trim()
//       ? `Based on your note "${prompt}", go for something clean, intentional, and camera-ready.`
//       : `Keep the outfit simple, fitted, and premium — let the fabric and tailoring speak.`,
//   ];
// }

// export default function AIStylist() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [result, setResult] = useState<string[]>([]);

//   const handleSubmit = (values: StylistFormValues) => {
//     setIsLoading(true);

//     setTimeout(() => {
//       setResult(generateLooks(values));
//       setIsLoading(false);
//     }, 1000);
//   };

//   return (
//     <section className="grid gap-6 xl:grid-cols-2">
//       <AIStylistForm onSubmit={handleSubmit} isLoading={isLoading} />
//       <AIResult result={result} />
//     </section>
//   );
// }