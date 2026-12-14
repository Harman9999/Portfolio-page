export default function ProjectLayout({label, project_name, des, children}){
    return (
        <div className="project-card">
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
    );
}