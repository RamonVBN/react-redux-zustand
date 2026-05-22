import ReactPlayer from 'react-player'
import { Loader } from 'lucide-react'
import { useStore, useZustandCurrentLesson } from '../zustand-store'

export function Video() {

    const  currentLesson = useZustandCurrentLesson()

    const isCourseLoading = useStore((state) => state.isLoading)

    const next = useStore((state) => state.next)

    return (
        <div className="w-full bg-zinc-950 aspect-video">

            {
                isCourseLoading ? (
                    <div className='flex h-full items-center justify-center'>
                        <Loader className='w-6 h-6 text-zinc-400 animate-spin'/>
                    </div>
                ) : (
                <ReactPlayer
                width="100%"
                height="100%"
                controls
                src={`https://youtu.be/${currentLesson?.id}`}
                onEnded={() =>  next()}
                playing
                />
                )
            }
        </div>
    )
}