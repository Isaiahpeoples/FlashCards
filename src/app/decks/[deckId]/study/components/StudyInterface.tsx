"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  CheckCircle,
  XCircle,
  Shuffle,
} from "lucide-react";
import Link from "next/link";
import { saveStudyResultAction } from "../actions";

interface StudyCard {
  id: number;
  front: string;
  back: string;
  deckId: number;
  createdAt: Date;
  updatedAt: Date;
}

interface Deck {
  id: number;
  title: string;
  description: string | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface StudyInterfaceProps {
  deck: Deck;
  cards: StudyCard[];
}

function shuffleCards(cards: StudyCard[]) {
  const next = [...cards];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export default function StudyInterface({ deck, cards }: StudyInterfaceProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [studyCards, setStudyCards] = useState<StudyCard[]>([...cards]);
  const [answers, setAnswers] = useState<Record<number, "correct" | "incorrect">>(
    {}
  );
  const [sessionCompleted, setSessionCompleted] = useState(false);

  const correctCount = useMemo(
    () => Object.values(answers).filter((value) => value === "correct").length,
    [answers]
  );
  const incorrectCount = useMemo(
    () => Object.values(answers).filter((value) => value === "incorrect").length,
    [answers]
  );

  const finishSession = async (
    nextAnswers: Record<number, "correct" | "incorrect">
  ) => {
    const correct = Object.values(nextAnswers).filter(
      (value) => value === "correct"
    ).length;
    const incorrect = Object.values(nextAnswers).filter(
      (value) => value === "incorrect"
    ).length;
    const answered = correct + incorrect;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

    setSessionCompleted(true);
    await saveStudyResultAction({
      deckId: deck.id,
      correct,
      incorrect,
      accuracy,
    });
  };

  const goToCard = (index: number) => {
    setCurrentCardIndex(index);
    setIsFlipped(false);
  };

  const handleNext = () => {
    if (currentCardIndex < studyCards.length - 1) {
      goToCard(currentCardIndex + 1);
    } else {
      void finishSession(answers);
    }
  };

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      goToCard(currentCardIndex - 1);
    }
  };

  const markAnswer = (value: "correct" | "incorrect") => {
    const currentCard = studyCards[currentCardIndex];
    const nextAnswers = { ...answers, [currentCard.id]: value };
    setAnswers(nextAnswers);

    if (currentCardIndex < studyCards.length - 1) {
      goToCard(currentCardIndex + 1);
    } else {
      void finishSession(nextAnswers);
    }
  };

  const handleShuffle = () => {
    setStudyCards(shuffleCards(studyCards));
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setAnswers({});
  };

  const handleRestart = () => {
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setAnswers({});
    setSessionCompleted(false);
    setStudyCards([...cards]);
  };

  const progress =
    studyCards.length > 0
      ? ((currentCardIndex + 1) / studyCards.length) * 100
      : 0;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (sessionCompleted) return;

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          handlePrevious();
          break;
        case "ArrowRight":
          event.preventDefault();
          handleNext();
          break;
        case " ":
          event.preventDefault();
          setIsFlipped((value) => !value);
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (sessionCompleted) {
    const answered = correctCount + incorrectCount;
    const accuracy =
      answered > 0 ? Math.round((correctCount / answered) * 100) : 0;

    return (
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Study session complete</CardTitle>
            <CardDescription>Nice work studying {deck.title}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-green-500">
                  {correctCount}
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-red-500">
                  {incorrectCount}
                </div>
                <div className="text-sm text-muted-foreground">Incorrect</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold">{accuracy}%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button onClick={handleRestart} className="flex-1">
                <RotateCcw className="mr-2 h-4 w-4" />
                Study Again
              </Button>
              <Link href={`/decks/${deck.id}`} className="flex-1">
                <Button variant="outline" className="w-full">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Deck
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentCard = studyCards[currentCardIndex];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <Link href={`/decks/${deck.id}`}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Deck
          </Button>
        </Link>
      </div>

      <div className="mb-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">{deck.title}</h1>
          <Button variant="outline" size="sm" onClick={handleShuffle}>
            <Shuffle className="mr-2 h-4 w-4" />
            Shuffle
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              Card {currentCardIndex + 1} of {studyCards.length}
            </span>
            <span>
              {correctCount} correct, {incorrectCount} incorrect
            </span>
          </div>
          <Progress value={progress} className="w-full" />
          <div className="text-center text-xs text-muted-foreground">
            Use arrow keys to navigate and spacebar to flip
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsFlipped((value) => !value)}
        className="flip-card mb-6 h-80 w-full text-left"
        aria-label="Flip flashcard"
      >
        <div className={`flip-card-inner h-full ${isFlipped ? "is-flipped" : ""}`}>
          <div className="flip-card-face flex flex-col items-center justify-center rounded-xl border border-border bg-card p-8 text-center">
            <p className="mb-4 text-sm text-muted-foreground">Front</p>
            <p className="text-lg leading-relaxed">{currentCard.front}</p>
            <p className="mt-6 text-sm text-muted-foreground">
              Click to reveal answer
            </p>
          </div>
          <div className="flip-card-face flip-card-back flex flex-col items-center justify-center rounded-xl border border-border bg-card p-8 text-center">
            <p className="mb-4 text-sm text-muted-foreground">Back</p>
            <p className="text-lg leading-relaxed">{currentCard.back}</p>
          </div>
        </div>
      </button>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentCardIndex === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          <Button
            variant="outline"
            onClick={() => setIsFlipped((value) => !value)}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Flip Card
          </Button>

          <Button variant="outline" onClick={handleNext}>
            {currentCardIndex === studyCards.length - 1 ? "Finish" : "Next"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {isFlipped && (
          <div className="flex gap-4">
            <Button
              variant="destructive"
              onClick={() => markAnswer("incorrect")}
              className="flex-1"
            >
              <XCircle className="mr-2 h-4 w-4" />
              Incorrect
            </Button>
            <Button
              variant="default"
              onClick={() => markAnswer("correct")}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Correct
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
