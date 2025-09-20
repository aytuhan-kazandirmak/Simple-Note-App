import { useForm } from "react-hook-form";
import { Button } from "../ui/button";
import type { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";
import type { allTexts } from "@/types/Text";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type React from "react";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { toast } from "sonner";
import { CircleCheckBig, LoaderCircle } from "lucide-react";

const schema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: "Title field is required!" })
    .max(50, { message: "Title must be at most 50 characters!" }),

  content: z.string(),
  isDone: z.boolean(),
});

type FormFields = z.infer<typeof schema>;

type NoteReactHookFormProps = {
  addNote: (note: allTexts) => void;
  updateNote: (note: allTexts) => void;
  selectedNote: allTexts | undefined;
  setSelectedItem: React.Dispatch<React.SetStateAction<allTexts | undefined>>;
  reference: React.RefObject<HTMLDivElement | null>;
};

export default function NoteReactHookForm({
  addNote,
  updateNote,
  selectedNote,
  setSelectedItem,
  reference,
}: NoteReactHookFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormFields>({
    defaultValues: { title: "", content: "", isDone: false },
    resolver: zodResolver(schema),
  });
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (selectedNote) {
      reset(selectedNote);
    } else {
      reset({ title: "", content: "", isDone: false });
    }
  }, [selectedNote, reset]);

  const onSubmit: SubmitHandler<FormFields> = (values) => {
    setLoading(true);
    let formData: allTexts;
    const currentDate = dayjs().format("DD-MM-YYYY HH:mm");
    if (selectedNote) {
      formData = {
        ...values,
        id: selectedNote.id,
        createdAt: selectedNote.createdAt,
        updatedAt: currentDate,
      };
      setTimeout(() => {
        updateNote(formData);
        toast(
          <div className="flex items-center gap-2">
            <CircleCheckBig className="text-green-600" />
            Note has been updated!
          </div>,
          {
            action: {
              label: "Undo",
              onClick: () => console.log("Undo"),
            },
          }
        );
        setSelectedItem(undefined);
        setLoading(false);
        reset();
      }, 1500);
    } else {
      formData = { ...values, id: uuidv4(), createdAt: currentDate };

      setTimeout(() => {
        addNote(formData);
        toast(
          <div className="flex items-center gap-2">
            <CircleCheckBig className="text-green-600" />
            Note has been created!
          </div>,
          {
            action: {
              label: "Undo",
              onClick: () => console.log("Undo"),
            },
          }
        );
        setLoading(false);
        reset();
      }, 1500);
    }
  };
  return (
    <Card ref={reference} className="mb-8">
      <CardHeader>
        <CardTitle>
          {selectedNote ? "Update The Note" : "Add a New Note"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-2 mb-4">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              className="bg-[#f3f3f5] p-2 rounded-[8px]"
              id="title"
              placeholder="Title is here"
              {...register("title")}
            />

            {errors.title && (
              <span className="text-red-500 text-xs">
                {errors.title.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2 mb-4">
            <label htmlFor="content">Content</label>
            <textarea
              className="bg-[#f3f3f5] p-2 rounded-[8px]"
              id="content"
              placeholder="Content is here"
              {...register("content")}
            />

            {errors.content && (
              <span className="text-red-500 text-xs">
                Content field is required!
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mb-4">
            <input
              className="w-4 h-4"
              id="isDone"
              type="checkbox"
              {...register("isDone")}
            />
            <label htmlFor="isDone">Tamamlandı!</label>

            {errors.content && (
              <span className="text-red-500 text-xs">
                Content field is required!
              </span>
            )}
          </div>
          <div className="w-full flex justify-end gap-2">
            <Button onClick={() => setSelectedItem(undefined)}>Cancel</Button>
            <Button type="submit">
              {loading ? (
                <div className="flex justify-center items-center gap-2">
                  <LoaderCircle className="animate-spin" /> Loading
                </div>
              ) : selectedNote ? (
                "Update Note"
              ) : (
                "Add Note"
              )}
              {}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
