type Link = { label: string; href: string };

type Project = {
  title: string;
  summary: string;
  points: string[];
  links: Link[];
};

const gh = (repo: string, label = repo): Link => ({
  label,
  href: `https://github.com/${repo}`,
});

const bosonProjects: Project[] = [
  {
    title: "LiDAR SLAM for Orchard Mapping",
    summary:
      "Brought up and compared three LiDAR SLAM systems on Boson's autonomous orchard vehicle (NVIDIA Jetson AGX Xavier) to build 3D maps of tree rows.",
    points: [
      "Deployed FAST-LIO, LIO-SAM and LOAM on the vehicle's LiDAR and IMU, including calibrating the sensor extrinsics and porting libraries to the Jetson.",
      "Compared map quality and drift across the three, and georeferenced the resulting maps with GPS.",
    ],
    links: [
      gh("hku-mars/FAST_LIO", "FAST-LIO"),
      gh("TixiaoShan/LIO-SAM", "LIO-SAM"),
      gh("DanMcGann/loam", "LOAM"),
    ],
  },
  {
    title: "3D Occupancy Mapping & Path Planning Between Tree Rows",
    summary:
      "Turned SLAM output into maps a robot can plan on, then planned paths through the orchard with both a research planner and ROS 2 Nav2.",
    points: [
      "Built probabilistic 3D OctoMaps with proper free-space raycasting, and tuned the sensor model with offline parameter sweeps.",
      "Implemented a ground-aware Octree A* planner and a Nav2 pipeline that projects the 3D map to 2D for planning.",
      "Filtered out weeds and LiDAR noise (intensity-based modeling plus clustering) so paths aren't blocked by grass, and extracted tree-trunk locations with k-means.",
      "Added a camera-based traversability layer to the Nav2 costmap that clears drivable vegetation.",
    ],
    links: [
      gh("OctoMap/octomap", "OctoMap"),
      gh("ros-navigation/navigation2", "Nav2"),
      gh("ucmrobotics/visualtraversabilityplugin", "Visual Traversability Plugin"),
    ],
  },
  {
    title: "Edge Perception Benchmarking on Jetson",
    summary:
      "Benchmarked vegetation-segmentation models for row following on the vehicle's embedded GPU to choose what to deploy.",
    points: [
      "Built a harness that measures latency, power, energy and mask accuracy across YOLOv8-seg, DeepLabV3, UNet and ENet.",
      "Compared TensorRT FP32, FP16 and INT8 builds, GPU vs. deep learning accelerator (DLA) offload, and CPU; FP16 on the GPU came out as the best trade-off.",
    ],
    links: [gh("ultralytics/ultralytics", "Ultralytics YOLO")],
  },
  {
    title: "Simulated Orchard Autonomy",
    summary:
      "Set up an orchard simulation in Gazebo and got the robot to map the orchard and drive itself between tree rows.",
    points: [
      "Built a SLAM → occupancy map → Nav2 pipeline for the simulated vehicle.",
      "Verified an autonomous 55 m run, including a correct headland U-turn into the next row.",
    ],
    links: [
      gh("gazebosim/gz-sim", "Gazebo"),
      gh("ros-navigation/navigation2", "Nav2"),
    ],
  },
];

const personalProjects: Project[] = [
  {
    title: "Autonomous Farm Data Robot",
    summary:
      "A Raspberry Pi rover that drives itself down crop rows. Built with a Raspberry Pi, OpenCV and Fusion 360.",
    points: [
      "Built a Raspberry Pi rover with OpenCV vision-based row-following, PID steering with IMU damping, and ultrasonic obstacle detection, tested on indoor mock crop rows; designed custom parts in Fusion 360.",
      "Wrote the IMU's I2C driver from its datasheet and used UART between modules; found Pi 4 compute was the real-time vision bottleneck, motivating follow-on Jetson edge-AI work.",
    ],
    links: [gh("asri1101/Agrover", "Agrover")],
  },
];

function ProjectCard({
  project,
  linkLabel = "Built on",
}: {
  project: Project;
  linkLabel?: string;
}) {
  return (
    <article className="project">
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <ul className="project-points">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="project-links">
        {linkLabel}:{" "}
        {project.links.map((link, i) => (
          <span key={link.href}>
            {i > 0 && " · "}
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </span>
        ))}
      </p>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <h2>Projects</h2>
      <section className="project-group">
        <h3 className="project-group-title">Boson Robotics</h3>
        <p className="project-group-intro">
          Autonomy work for agricultural robots operating in orchards.
        </p>
        {bosonProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>
      <section className="project-group">
        <h3 className="project-group-title">Personal</h3>
        {personalProjects.map((project) => (
          <ProjectCard key={project.title} project={project} linkLabel="Code" />
        ))}
      </section>
    </>
  );
}
