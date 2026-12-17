import { NavLink } from 'react-router-dom'
import { projects } from '../json/project.json'

export default function ProjectCard( {projectNumber} ) {
        const projectTitle = projects[projectNumber].title;
        const projectLiveLink = projects[projectNumber].liveLink;
        const projectImgSrc = projects[projectNumber].imgSrc;
        const projectDescription = projects[projectNumber].description;
        const projectGithubLink = projects[projectNumber].githubLink;

    return(
            <div>
                <div className="flex justify-center">
                    <h1 className='text-[20px] md:text-[22.5px] my-[7.5px] md:my-[10px]'> { projectTitle } </h1>
                </div>

                <div className="max-md:flex max-md:justify-center">
                    <div className="max-md:flex max-md:justify-center max-md:w-[210px] shadow-[0_0.125rem_20rem_-2.75rem_gray] rounded-[7.5px] px-1 py-3">
                        <NavLink
                            to={ projectLiveLink }
                            className="md:grid md:object-contain"
                        >
                            <img
                                src={ projectImgSrc }
                                alt=""
                                className='justify-self-center self-center w-[190px] md:w-[300px] h-[240px] md:h-[350px]'
                            />
                        </NavLink>
                    </div>
                </div>

                {/* <h3 className='text-[5px] md:text-[10px] my-[10px] md:mt-[10px] ml-[15px] md:ml-[10px] '>{ projects[projectNumber].category }</h3> */}

                <p className="my-[10px] md:my-[15px] justify-self-center self-center text-center text-[12.5px] md:text-[15px] max-w-[300px] md:max-w-[230px] text-gray-600">
                    { projectDescription }
                </p>
                
                <div className="flex justify-center">
                    <div className='flex text-[10px] md:text-[10px] gap-[15px] text-gray-500 md:my-[15px] '>
                        <NavLink
                            to={ projectLiveLink }
                            className="grid"
                        >
                            <p className='hover:text-gray-600 active:text-gray-800'>View Site</p>
                        </NavLink>
                        <NavLink
                            to={ projectGithubLink}
                            className="grid"
                        >
                            <p className='hover:text-gray-600 active:text-gray-800'>View Github</p>
                        </NavLink>
                    </div>
                </div>
            </div>
    )
}