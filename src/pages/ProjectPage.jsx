import ProjectCard from "../components/ProjectCard"

export default function ProjectPage() {
    return(
        <div id="project-page" className="min-mx-[5px] my-[25px] md:my-[50px]">
            <div className="flex justify-center">
                <h1 className="my-[12.5px] md:my-[25px] font-bold text-[25px] md:text-[50px] text-indigo-700">Projects</h1>
            </div>

            <div className='flex flex-wrap justify-center sm:gap-[33px] shrink-0' id='project-wrapper'>
                <ProjectCard projectNumber={'0'} />

                <ProjectCard projectNumber={'1'} />

                <ProjectCard projectNumber={'2'} />

                <ProjectCard projectNumber={'3'} />
            </div>
        </div>
    )
}