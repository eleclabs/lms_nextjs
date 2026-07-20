"use client"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";
 

export const LessonVideo = ({ courseId,lesson,module}) => {
    const [hasWindow, setHasWindow] = useState(false);
    const [started, setStarted] = useState(false);
    const [ended, setEnded] = useState(false);
    const [duration, setDuration] = useState(0);

    const router = useRouter();

    useEffect(() => {
        if (typeof window !== "undefined") {
            setHasWindow(true);
        }
    },[]);

    useEffect(() => {
        async function updateLessonWatch(){
            const response = await fetch("/api/lesson-watch", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    courseId:courseId,
                    lessonId: lesson.id,
                    moduleSlug: module,
                    state: "started", 
                    lastTime: 0 
                })
            });
            if (response.status === 200) {
                const result = await response.text();
                console.log(result);
                setStarted(false);
            }
        }
        started && updateLessonWatch(); 
    },[courseId, lesson.id, module, started]);

    useEffect(() => {
        async function updateLessonWatch(){
            const response = await fetch("/api/lesson-watch", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    courseId:courseId,
                    lessonId: lesson.id,
                    moduleSlug: module,
                    state: "completed", 
                    lastTime: duration
                })
            });
            if (response.status === 200) {
                const result = await response.text(); 
                setEnded(false);
                router.refresh();
            }
        }
        ended && updateLessonWatch();  
    },[courseId, duration, ended, lesson.id, module, router]);

    function handleOnStart(){
        console.log("handleOnStart")
        setStarted(true);
    }
    function handleOnEnded(){
        console.log("handleOnEnded")
        setEnded(true);
    }
    function handleOnDurationChange(event){
        const nextDuration = event.currentTarget.duration;
        console.log("handleOnDuration", nextDuration)
        setDuration(nextDuration);
    }
    function handleOnProgress(){
        // console.log("handleOnStart") 
    }


    return (
        <>
        {
            hasWindow && (
                <ReactPlayer
                    src={lesson.video_url}
                    width="100%"
                    height="470px"
                    controls={true}
                    onStart={handleOnStart}
                    onDurationChange={handleOnDurationChange}
                    onProgress={handleOnProgress}
                    onEnded={handleOnEnded} 
                />
            )
        }
            
        </>
    );
};
 
