export default function ProjectLayout({projectNum, classN, classC, label, project_name, des, image, children}){
    return (
      <div className="container-project-cards">
        <p>{projectNum}</p>
        <div className={classN}>
          <div className={classC}>
              <span className="section-label">
                {label}
              </span>

              <h3>{project_name}</h3>

              <p>
                {des}
              </p>

              <div className="project-tags">
                {children}
              </div>
          </div>
          <div className="image">
            <img src= {image} />
          </div>
        </div>
      </div>
    );
}

