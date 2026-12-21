import { useState } from 'react'
import { NavLink } from 'react-router-dom';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css'

export default function Hero() {
    const [heroImageLoaded, setHeroImageLoaded] = useState(false);
    const [mdHeroImageLoaded, setMdHeroImageLoaded] = useState(false);

    return(
        <div 
            className="grid max-md:justify-items-center justify-contents-center px-auto md:px-[150px] pt-[25px] md:py-[50px] mx-auto justify-self-center"  
            id='hero'
        >

            <h1
                id='hi'
                className='text-transparent'
            >
                hi
            </h1>

            { !heroImageLoaded && (
                <div className='md:hidden max-w-[150px] max-h-[150px] justify-content-center self-center '>
                    <Skeleton
                        width={150}
                        height={150}
                        borderRadius={250}
                    />
                </div>
            )}

            <img 
                id='hero-photo' 
                className={`${heroImageLoaded ? 'md:hidden' : 'hidden'} max-w-[150px] max-h-[150px] justify-content-center self-center `}
                src="/img/hero-photo.svg" 
                alt="" 
                onLoad={() => {setHeroImageLoaded(true)}}
            />

            <div 
                id='hero-heading' 
                className="text-[16px] md:text-[24px] max-md:text-center md:text-start max-md:mbs-[26.5px] text-gray-600 flex items-center"
            >
                <h1>Hi, I am <b className="text-[17px] md:text-[25px] text-black">Munawar Ali</b></h1>
            </div>

            <div 
                id='hero-para' 
                className="md:text-[24px] max-md:text-center md:text-start max-md:mbs-[15px] text-gray-600"
            >
                <p className='md:pt-[50px] '>A web designer, developer, and student at Farook College, Calicut.</p>
            </div>

            <p 
                id='hero-para-2' 
                className="text-[15px] md:text-[24px] w-[360px] md:w-[657px] max-md:text-center md:text-start max-md:mbs-[12px] text-gray-600 items-center"
            >
                With hands-on experience in <b className="text-black">CSS</b>, <b className="text-black">JavaScript</b>, and <b className="text-black">modern web technologies</b>. 
                I build fast, mobile-ready websites and offer ongoing web support to help businesses look sharp 
                and convert more visitors.
            </p>

            { !mdHeroImageLoaded && (
                <div 
                    id='md-hero-photo' 
                    className="max-md:hidden justify-center mx-auto pl-[100px] pt-[10px] "
                >
                    <Skeleton 
                        width={325}
                        height={325}
                        borderRadius={250}
                    />
                </div>
            )}

            <div 
                id='md-hero-photo' 
                className={`max-md:hidden justify-center mx-auto pl-[100px] ${ mdHeroImageLoaded ? 'block' : 'hidden' } pt-[10px] `}
            >
                <img 
                    className='max-w-[325px]' 
                    src="/img/md-hero-photo.png" 
                    onLoad={() => {setMdHeroImageLoaded(true)}}
                    alt="" 
                />
            </div>




            <div id='social-icons' className='flex gap-[10px] md:gap-[15px] mbs-[12.5px] md:mbs-[45px] justify-center md:pl-[100px]'> 
                    <NavLink to="https://wa.me//919961313991?text=Hi, I'd like to work with you!">
                        <svg className="icon | h-[13.33px] hover:h-[15px] active:h-[15px] md:h-[30px] md:hover:h-[31px] md:active:h-[31px] w-[13.33px] hover:w-[15px] active:w-[15px] md:w-[30px] md:hover:w-[31px] md:active:w-[31px] rounded">
                            <use xlinkHref="/img/social-icon-s.svg#whatsapp-svgrepo-com"></use>
                        </svg>
                    </NavLink>
                    
                    <NavLink to="https://github.com/Webmav">
                        <svg className="icon | h-[13.33px] hover:h-[15px] active:h-[15px] md:h-[30px] md:hover:h-[31px] md:active:h-[31px] w-[13.33px] hover:w-[15px] active:w-[15px] md:w-[30px] md:hover:w-[31px] md:active:w-[31px] rounded">
                            <use xlinkHref="/img/social-icon-s.svg#github-svgrepo-com"></use>
                        </svg>
                    </NavLink>
                    
                    <NavLink to="https://www.linkedin.com/in/munawaraliv">
                        <svg className="icon | h-[13.33px] hover:h-[15px] active:h-[15px] md:h-[30px] md:hover:h-[31px] md:active:h-[31px] w-[13.33px] hover:w-[15px] active:w-[15px] md:w-[30px] md:hover:w-[31px] md:active:w-[31px] rounded">
                            <use xlinkHref="/img/social-icon-s.svg#linkedin-svgrepo-com"></use>
                        </svg>
                    </NavLink>

                    <a href="mailto:webmav07@gmail.com">
                        <svg className="icon | h-[13.33px] hover:h-[15px] active:h-[15px] md:h-[30px] md:hover:h-[31px] md:active:h-[31px] w-[13.33px] hover:w-[15px] active:w-[15px] md:w-[30px] md:hover:w-[31px] md:active:w-[31px] rounded">
                            <use xlinkHref="/img/social-icon-s.svg#gmail-svgrepo-com"></use>
                        </svg>
                    </a>


            </div>

            <h1 id="hello" className='text-transparent max-md:hidden'>hello</h1>
        </div>
    )
}