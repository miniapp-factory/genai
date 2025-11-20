"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

type Animal = "cat" | "dog" | "fox" | "hamster" | "horse";

const questions: { question: string; options: { text: string; value: Animal }[] }[] = [
  {
    question: "What’s your favorite activity?",
    options: [
      { text: "Chasing mice", value: "cat" },
      { text: "Playing fetch", value: "dog" },
      { text: "Hunting in the woods", value: "fox" },
      { text: "Nibbling on seeds", value: "hamster" },
      { text: "Galloping in fields", value: "horse" },
    ],
  },
  {
    question: "How do you prefer to travel?",
    options: [
      { text: "Climbing trees", value: "cat" },
      { text: "Running on all fours", value: "dog" },
      { text: "Sneaking through bushes", value: "fox" },
      { text: "Staying in a cozy burrow", value: "hamster" },
      { text: "Riding on a rider’s back", value: "horse" },
    ],
  },
  {
    question: "What’s your personality like?",
    options: [
      { text: "Independent", value: "cat" },
      { text: "Friendly", value: "dog" },
      { text: "Clever", value: "fox" },
      { text: "Curious", value: "hamster" },
      { text: "Strong", value: "horse" },
    ],
  },
  {
    question: "What’s your favorite food?",
    options: [
      { text: "Fish", value: "cat" },
      { text: "Bones", value: "dog" },
      { text: "Insects", value: "fox" },
      { text: "Seeds", value: "hamster" },
      { text: "Grass", value: "horse" },
    ],
  },
  {
    question: "How do you handle stress?",
    options: [
      { text: "Curl up", value: "cat" },
      { text: "Run around", value: "dog" },
      { text: "Hide", value: "fox" },
      { text: "Hide in a nest", value: "hamster" },
      { text: "Stand tall", value: "horse" },
    ],
  },
];

function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Animal[]>([]);
  const [result, setResult] = useState<Animal | null>(null);

  const handleAnswer = (animal: Animal) => {
    const newAnswers = [...answers, animal];
    setAnswers(newAnswers);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      const counts: Record<Animal, number> = {
        cat: 0,
        dog: 0,
        fox: 0,
        hamster: 0,
        horse: 0,
      };
      newAnswers.forEach((a) => (counts[a] += 1));
      const max = Math.max(...Object.values(counts));
      const topAnimals = Object.entries(counts)
        .filter(([, v]) => v === max)
        .map(([k]) => k as Animal);
      setResult(topAnimals[0]); // pick first in case of tie
    }
  };

  const handleRetake = () => {
    setCurrent(0);
    setAnswers([]);
    setResult(null);
  };

  if (result) {
    return (
      <div className="flex flex-col items-center gap-4">
        <h2 className="text-xl font-semibold">You are most similar to a {result}!</h2>
        <img
          src={`/${result}.png`}
          alt={result}
          width={256}
          height={256}
          className="rounded-md"
        />
        <Share text={`I am most similar to a ${result}! ${url}`} />
        <Button variant="outline" onClick={handleRetake}>
          Retake Quiz
        </Button>
      </div>
    );
  }

  const shuffledOptions = shuffleArray(questions[current].options);

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="text-xl font-semibold">{questions[current].question}</h2>
      <div className="flex flex-col gap-2">
        {shuffledOptions.map((opt) => (
          <Button
            key={opt.text}
            onClick={() => handleAnswer(opt.value)}
            className="w-full"
          >
            {opt.text}
          </Button>
        ))}
      </div>
    </div>
  );
}
