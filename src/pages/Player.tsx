import { MessageCircle } from "lucide-react";
import { Header } from "../components/Header";
import { Video } from "../components/Video";
import { Module } from "../components/Module";
import { useAppDispatch, useAppSelector } from "../store";
import { useEffect } from "react";
import { loadCourse } from "../store/slices/player";

export function Player(){

    const dispatch = useAppDispatch()

    const modules = useAppSelector((state) => state.player.course?.modules)

    useEffect(() => {
        dispatch(loadCourse())
    }, [])

    return (
        <div className="h-screen bg-zinc-950 text-zinc-50 flex justify-center items-center" >
            <div className="flex w-275 flex-col gap-6">
                <div className="flex items-center justify-between ">
                  <Header/>

                    <button className="flex items-center gap-2 rounded bg-violet-500 px-3 py-2 text-sm font-medium text-white hover:bg-violet-600">
                        Deixar feedback
                        <MessageCircle className="w-4 h-4"/>
                    </button>
                </div>

                <main className="relative flex overflow-hidden rounded-lg border-zinc-800 bg-zinc-900 shadow pr-80">
                    <div className="flex-1">
                        <Video/>
                    </div>
                    <aside className="absolute top-0 bottom-0 right-0 w-80 border-l divide-y-2 divide-zinc-900 border-zinc-800 bg-zinc-900  overflow-y-auto
                    [&::-webkit-scrollbar]:w-2
                    [&::-webkit-scrollbar-track]:rounded-full
                    [&::-webkit-scrollbar-track]:bg-stone-100
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    [&::-webkit-scrollbar-thumb]:bg-stone-300
                    dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                    dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500">
                        
                        {
                            modules && modules.map((m, i) => {

                                return (
                                    <Module 
                                    key={m.id} 
                                    title={m.title} 
                                    moduleIndex={i} 
                                    amountOfLessons={m.lessons.length}/>
                                )
                            })
                        }
                    
                    </aside>
                </main>
            </div>
        </div>
    )
}