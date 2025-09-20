import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash, CircleCheckBig, SquarePen } from "lucide-react";
import type { allTexts } from "@/types/Text";
import { toast } from "sonner";
import { Badge } from "../ui/badge";
import type React from "react";

type NoteCardProps = {
  text: allTexts;
  deleteNote: (id: string) => void;
  setSelectedItem: React.Dispatch<React.SetStateAction<allTexts | undefined>>;
  reference: React.RefObject<HTMLDivElement | null>;
};

export default function NoteCard({
  text,
  deleteNote,
  setSelectedItem,
  reference,
}: NoteCardProps) {
  return (
    <Card
      className={`${
        text.isDone
          ? "bg-green-50 border-green-200"
          : "bg-white border-gray-200"
      }`}
    >
      <CardHeader>
        <div className="flex justify-between">
          <CardTitle>
            <div className="flex items-center gap-4">
              {text.isDone && <CircleCheckBig className="text-green-600" />}
              <span
                className={`${text.isDone ? "line-through" : "no-underline"}`}
              >
                {text.title}
              </span>
            </div>
            {text.isDone && (
              <div className="mt-2 flex items-center gap-4">
                <Badge className="bg-green-600">Completed</Badge>
                <Badge className="bg-gray-200 text-gray-800">
                  Created: {text.createdAt}
                </Badge>
              </div>
            )}
          </CardTitle>
          <div className="flex ">
            <Button
              onClick={() => {
                setSelectedItem(text);
                window.scrollTo({
                  top: reference?.current?.offsetTop,
                  behavior: "smooth",
                });
              }}
              variant="ghost"
            >
              <SquarePen />
            </Button>
            <Button
              onClick={() => {
                deleteNote(text.id);
                toast(
                  <div className="flex items-center gap-2">
                    <CircleCheckBig className="text-green-600" />
                    Note has been deleted!
                  </div>,
                  {
                    action: {
                      label: "Undo",
                      onClick: () => console.log("Undo"),
                    },
                  }
                );
              }}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
              variant="ghost"
            >
              <Trash />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="break-words">{text.content}</CardContent>
    </Card>
  );
}
