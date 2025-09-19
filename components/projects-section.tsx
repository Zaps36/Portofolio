"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Github, Award, ChevronLeft, ChevronRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Smart Trash Bin with ESP32-CAM and Flask",
    summary: "IoT waste management system with image classification and trash level detection.",
    role: "Backend & IoT Integration Engineer",
    github: "https://github.com/Zaps36/smart_trash_can-app",
    tags: ["IoT", "ESP32", "Flask", "Python", "Computer Vision"],
    image: "/Shijin4.jpg",
    galleryImages: [
      "/Shijin2.jpg",
      "/Shijin1.jpg",
      "/Shijin3.jpg",
      "/Shijin4.jpg",
    ],
    fullDescription:
      "Developed a comprehensive IoT waste management solution that combines hardware and software to optimize waste collection. The system uses ESP32-CAM for image classification to identify waste types and ultrasonic sensors for level detection. Built a Flask backend to process data and provide real-time monitoring through a web dashboard.",
    learnings:
      "Gained experience in IoT hardware integration, real-time data processing, and building scalable backend systems for IoT applications.",
  },
  {
    id: 2,
    title: "Guitar Chord Recognition App Using CNN",
    summary: "AI app that classifies guitar chords from audio input using CNNs.",
    role: "Developer, Data Engineer, Model Trainer",
    github: "https://github.com/Zaps36/guitar_chord_recognition",
    tags: ["AI/ML", "CNN", "TensorFlow", "Audio Processing", "Python"],
    image: "/Chord1.jpg",
    galleryImages: [
      "/Chord1.jpg",
      "/Chord2.jpg",
      "/Chord3.jpg",
      "/Chord4.jpg",
    ],
    fullDescription:
      "Created an intelligent music application that recognizes guitar chords from audio input using Convolutional Neural Networks. Implemented spectrogram analysis for audio feature extraction and trained a CNN model to classify different chord types with high accuracy. The app provides real-time chord recognition for musicians.",
    learnings:
      "Deepened understanding of audio signal processing, CNN architectures, and the challenges of real-time AI inference in music applications.",
  },
  {
    id: 3,
    title: "Flancer – Freelance Marketplace for Beginners",
    summary: "Platform to help students find freelance opportunities and build credibility.",
    role: "Ideator, Designer, Prototype Builder",
    github: "https://github.com/ranslemus/Flancer",
    tags: ["Web Development", "UI/UX", "Marketplace", "React", "Node.js"],
    image: "/Flancer1.png",
    galleryImages: [
      "/Flancer1.png",
      "/Flancer2.png",
      "/Flancer3.jpg",
      "/Flancer4.jpg",
    ],
    fullDescription:
      "Designed and prototyped a freelance marketplace specifically tailored for students and beginners. The platform focuses on building credibility through a structured rating system and provides educational resources to help new freelancers succeed. Created comprehensive user flows and interactive prototypes.",
    learnings:
      "Learned about marketplace dynamics, user experience design for multi-sided platforms, and the importance of building trust in digital marketplaces.",
  },
  {
    id: 4,
    title: "ONO – AI-Powered Study Assistant on ICP",
    summary: "Web3-native learning assistant with AI tutor, decentralized storage, and file management.",
    role: "Backend Developer (AI integration, ICP file system)",
    github: "https://github.com/farrfoxr/ono",
    tags: ["Web3", "AI", "ICP", "Blockchain", "React"],
    image: "/ONO1.jpg",
    galleryImages: [
      "/ONO1.jpg",
      "/ONO2.jpg",
      "/ONO3.jpg",
      "/ONO4.png",
    ],
    fullDescription:
      "Developed the backend infrastructure for an AI-powered study assistant built on the Internet Computer Protocol (ICP). Integrated AI tutoring capabilities with decentralized file storage, creating a Web3-native learning platform. Won 2nd place at Codefest 14, demonstrating the potential of decentralized educational technology.",
    learnings:
      "Gained expertise in Web3 development, blockchain integration, and building decentralized applications with real-world utility.",
    award: "2nd Winner, Codefest 14",
  },
]

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev === selectedProject.galleryImages.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev === 0 ? selectedProject.galleryImages.length - 1 : prev - 1))
    }
  }

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12 text-balance">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border/50"
              >
                <CardHeader className="pb-4">
                  <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors text-balance">
                      {project.title}
                    </CardTitle>
                    {project.award && (
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        <Award className="w-3 h-3 mr-1" />
                        Award
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed text-pretty">{project.summary}</p>
                  <p className="text-sm font-medium text-primary">Role: {project.role}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center space-x-3 pt-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedProject(project)
                            setCurrentImageIndex(0)
                          }}
                          className="hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          Learn More
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold text-balance">
                            {selectedProject?.title}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6">
                          <div className="relative">
                            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                              <img
                                src={selectedProject?.galleryImages[currentImageIndex] || "/placeholder.svg"}
                                alt={`${selectedProject?.title} - Image ${currentImageIndex + 1}`}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            {selectedProject && selectedProject.galleryImages.length > 1 && (
                              <>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
                                  onClick={prevImage}
                                >
                                  <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
                                  onClick={nextImage}
                                >
                                  <ChevronRight className="h-4 w-4" />
                                </Button>
                                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
                                  {selectedProject.galleryImages.map((_, index) => (
                                    <button
                                      key={index}
                                      className={`w-2 h-2 rounded-full transition-colors ${
                                        index === currentImageIndex ? "bg-primary" : "bg-background/60"
                                      }`}
                                      onClick={() => setCurrentImageIndex(index)}
                                    />
                                  ))}
                                </div>
                              </>
                            )}
                          </div>

                          {selectedProject?.award && (
                            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 w-fit">
                              <Award className="w-3 h-3 mr-1" />
                              {selectedProject.award}
                            </Badge>
                          )}

                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Project Overview</h4>
                            <p className="text-muted-foreground leading-relaxed text-pretty">
                              {selectedProject?.fullDescription}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Key Learnings</h4>
                            <p className="text-muted-foreground leading-relaxed text-pretty">
                              {selectedProject?.learnings}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Technologies Used</h4>
                            <div className="flex flex-wrap gap-2">
                              {selectedProject?.tags.map((tag) => (
                                <Badge key={tag} variant="outline">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    {project.github !== "#" && (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="hover:bg-primary hover:text-primary-foreground transition-colors bg-transparent"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
