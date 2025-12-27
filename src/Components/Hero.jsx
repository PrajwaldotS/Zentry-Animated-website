import { useEffect } from 'react'
import { useState, useRef } from 'react';
import Button from './Button';
import { TiLocationArrow } from 'react-icons/ti';
import { useGSAP } from '@gsap/react';
import gsap  from 'gsap';
import { ScrollTrigger } from 'gsap/all';
gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
    const [currentIndex, setcurrentIndex] = useState(1);
    const [hasClicked, sethasClicked] = useState(false);
    const [isLoading, setisLoading] = useState(true);
    const [loadedVideo, setloadedVideo] = useState(0);
    const totalVideos = 4;
    const nextVideoRef = useRef(null);
    const upcommingVideoIndex =  (currentIndex  % totalVideos ) + 1;
    const handleVideoLoad = () => {
      setloadedVideo((prev) => prev + 1);
    }
    const handleMiniVdClick = () =>{
      sethasClicked(true);
      setcurrentIndex(upcommingVideoIndex);
  }  
  const getVideoSource = (index) => {
      return `/videos/hero-${index}.mp4`;
  }
  // Animation Logic for making video changing animation smooth
  useGSAP(() => {
  if (hasClicked) {
    gsap.set("#next-video", { visibility: "visible" });
    gsap.to('#next-video', {
      transformOrigin:'center center',
      scale:1,
      duration:1,
      width:'100%',
      height:'100%',
      ease:'power1.inOut',
      onStart: () => nextVideoRef.current.play(),
    
  });
  gsap.from('#current-video',{
    transformOrigin:'center center',
    scale:0,
    duration:1.5,
    ease:'power1.inOut',
  })
  }
}, {
  dependencies: [currentIndex],
  revertOnUpdate: true
});
useEffect(()=>{
  if(loadedVideo >= 2){ 
    setisLoading(false);
  }
}, [loadedVideo]);

// gsap for make the hero video in a reactangle shape on scroll
useGSAP(()=>{
  gsap.set('#video-frame',{
    clipPath:'polygon(14% 0%, 80% 0%, 90% 90%, 0% 100%)',
    borderRadius:'0 0 0 0'
  })
  gsap.from('#video-frame',{
    clipPath:'polygon(0% 0% , 100% 0%, 100% 100% , 0% 100%)',
    borderRadius:'0 0 0 0', 
    ease:'power1.inOut', 
    scrollTrigger:{
      trigger:'#video-frame',
      start:'center center',
      end:'bottom center',
      scrub:true,
    }
  })
})

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {isLoading && (
        <div className='flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-violet-50'> 
          <div className='three-body'>
          <div className="three-body__dot"></div>
          <div className="three-body__dot"></div>
          <div className="three-body__dot"></div>  
          </div>  
        </div>
      )
      }
        <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
            <div>
                <div className='mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-x-hidden rounded-lg'>
                    <div onClick={handleMiniVdClick} className='origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100 overflow-hidden'>
                      <video
                      src={getVideoSource(upcommingVideoIndex)}
                      loop 
                      muted
                      id='current-video'
                      className='size-64 origin-center scale-150 object-cover object-center'
                      onLoadedData={handleVideoLoad}
                      ref={nextVideoRef}
                      />
                    </div>
                </div>
                <video
                 ref={nextVideoRef}
                 src={getVideoSource(currentIndex)}
                 loop
                 muted
                 id='next-video'
                 className='absolute-center invisible absolute z-20 sie-64 object-cover origin-center'
                 onLoadedData={handleVideoLoad}
                />
                <video 
                src={getVideoSource(currentIndex)}
                autoPlay
                loop
                muted
                className='absolute left-0 top-0 size-full object-cover object-center'
                />
            </div>
            <h1 className='special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75'>G<b>a</b>ming</h1>
            <div className='absolute left-0 top-0 z-40 size-full'>
              <div className='mt-15 px-5 sm:px-10'>
                <h1 className='special-font hero-heading mt-20 text-blue-100'>redefin<b>e</b></h1>
                <p className='mb-5max-w-64 font-robert-regular text-blue-100'>
                  Enter the Metagame Layer <br />
                  Unleash the Play Economy
                </p>
                <Button
                id="watch-trailer" 
                title="Watch Trailer" 
                leftIcon={<TiLocationArrow/>}
                containerClassName="bg-yellow-300 flex-center gap-1"/>

              </div>
            </div>
        </div>
        <h1 className='special-font hero-heading absolute bottom-5 right-5   text-black'>G<b>a</b>ming</h1>
    </div>
  )
}

export default Hero ; 
