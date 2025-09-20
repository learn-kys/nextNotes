"use client"
import SpotlightCard from "@/components/SpotlightCard";
import { Button } from "@/components/ui/button";
import { Note } from "@/schemas/NoteSchema";
import { Loader2 } from "lucide-react";
import { FaEdit } from "react-icons/fa";

const DashboardPage = ({ notes }: { notes: Note[] }) => {

  if (!notes) {
    return (
      <div className="mainContainer w-screen h-screen flex justify-center items-center pt-36 md:px-20 px-5 min-h-screen bg-neutral-950 antialiased bg-grid-white/[0.02]">
        <Loader2 className="w-4 h-4 animate-spin" />
      </div>
    )
  }

  if (notes.length === 0) {
    return (
      <div className="mainContainer w-screen h-screen flex justify-center items-center pt-36 md:px-20 px-5 min-h-screen bg-neutral-950 antialiased bg-grid-white/[0.02]">
        <p className="text-white text-2xl font-bold">No notes found</p>
      </div>
    )
  }

  return (
    <div className="mainContainer pt-36 md:px-20 px-5 min-h-screen bg-neutral-950 antialiased bg-grid-white/[0.02]">

      {/* Page Title */}
      <h1 className="text-white text-2xl font-bold text-center">Your Notes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">

        {
          notes.map((note) => {
            return (
              <SpotlightCard
                key={note._id as string}
                className="custom-spotlight-card flex flex-row"
                spotlightColor="rgba(0, 229, 255, 0.2)"
              >
                <div className="flex flex-col w-full">

                  {/* Card Title */}
                  <div className="action h-10 w-full flex justify-between items-center">
                    <h1 className="text-white text-2xl font-bold line-clamp-1">{note.title}</h1>
                  </div>

                  {/* Card Content */}
                  <div className="mt-5">
                    <div className="max-h-[190px] md:min-h-[80px] md:h-auto overflow-hidden">
                      <p className="text-white text-lg mt-2 md:max-w-lg line-clamp-6">
                        {note.content}
                      </p>
                    </div>
                    <div className="foot flex justify-between items-center">


                      <Button
                        variant="outline"
                        className=" cursor-pointer hover:text-red-700">
                        <FaEdit className="text-red-500" />
                      </Button>

                      <h1 className="text-white text-xs text-start">
                        Created: {
                          new Date(note.createdAt).toLocaleString()
                        }
                      </h1>
                    </div>
                  </div>

                </div>

              </SpotlightCard>
            )
          })
        }



      </div>


    </div>
  );
};

export default DashboardPage;