"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Eye, EyeOff, Trash2 } from "lucide-react";
import EditCardDialog from "./EditCardDialog";
import DeleteCardDialog from "./DeleteCardDialog";

export default function CardTile({
  cardId,
  front,
  back,
}: {
  cardId: number;
  front: string;
  back: string;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="space-y-3 pt-6">
        <div>
          <h4 className="mb-1 font-medium">Front</h4>
          <p className="rounded bg-muted p-2 text-sm text-muted-foreground">
            {front}
          </p>
        </div>
        <div>
          <h4 className="mb-1 font-medium">Back</h4>
          <p className="min-h-10 rounded bg-muted p-2 text-sm text-muted-foreground">
            {revealed ? back : "Answer hidden"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => setRevealed((value) => !value)}
          >
            {revealed ? (
              <EyeOff className="mr-1 h-3 w-3" />
            ) : (
              <Eye className="mr-1 h-3 w-3" />
            )}
            {revealed ? "Hide" : "Reveal"}
          </Button>
          <EditCardDialog
            cardId={cardId}
            currentFront={front}
            currentBack={back}
            trigger={
              <Button variant="outline" size="sm" className="flex-1">
                <Edit className="mr-1 h-3 w-3" />
                Edit
              </Button>
            }
          />
          <DeleteCardDialog
            cardId={cardId}
            cardFront={front}
            trigger={
              <Button variant="outline" size="sm" className="flex-1">
                <Trash2 className="mr-1 h-3 w-3" />
                Delete
              </Button>
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
