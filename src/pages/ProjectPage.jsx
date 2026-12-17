import ProjectCard from "../components/ProjectCard"

export default function ProjectPage() {
    return(
        <div id="project-page" className="min-px-[5px] py-[25px] md:py-[50px] bg-white">
            <div className="flex justify-center">
                <h1 className="my-[12.5px] md:my-[25px] font-bold text-[25px] md:text-[50px] text-indigo-700">Projects</h1>
            </div>

            <div className='flex flex-wrap justify-center gap-[33px] shrink-0' id='project-wrapper'>
                <ProjectCard projectNumber={'0'} />

                <ProjectCard projectNumber={'1'} />

                <ProjectCard projectNumber={'2'} />

                <ProjectCard projectNumber={'3'} />
            </div>
        </div>
    )
}