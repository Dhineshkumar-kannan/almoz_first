import React, { useEffect, useRef, useState } from 'react'

const Countup = ({target, duration = 2000}) => {
    const [count, setCount] = useState(0)
    const elementRef = useRef(null)
    const [start, setStart] = useState(false)

    useEffect(()=>{
        const observer = new IntersectionObserver(([entry])=>{
            if(entry.isIntersecting){
                setStart(true)
                observer.disconnect()
            }
        }, {threshold: 0.5})
        if(elementRef.current){
            observer.observe(elementRef.current)
        }
        return () => observer.disconnect()
    }, [])

    useEffect(()=>{
        if(!start) return
        let startTime = null;
        let animationFrame;

        const animate = (timestamp) =>{
            if(!startTime) startTime = timestamp;
            
            const progress = Math.min( (timestamp - startTime) / duration, 1 )
            setCount(Math.floor(progress * target))

            if(progress < 1){
                animationFrame = requestAnimationFrame(animate)
            }else{
                setCount(target)
            }
        }

        animationFrame = requestAnimationFrame(animate)

        return () => cancelAnimationFrame(animationFrame)

    }, [start, target, duration])
  return (
    <>
    <span ref={elementRef}>
        {count.toLocaleString()}+
    </span>
    </>
  )
}

export default Countup