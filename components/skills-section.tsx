"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Globe, Brain, Cpu, Database, Palette } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Python", "JavaScript", "TypeScript"],
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["Flask", "React", "Node.js", "Next.js", "HTML/CSS"],
    color: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    skills: ["TensorFlow", "CNNs", "Spectrogram Analysis", "Computer Vision"],
    color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  {
    title: "IoT & Hardware",
    icon: Cpu,
    skills: ["ESP32", "Ultrasonic Sensors", "Hardware Integration"],
    color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["Supabase", "PostgreSQL", "MongoDB"],
    color: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  {
    title: "Tools & Design",
    icon: Palette,
    skills: ["Git", "GitHub", "Figma", "VS Code"],
    color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12 text-balance">
            Skills & Technologies
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={category.title}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`p-2 rounded-lg ${category.color}`}>
                      <category.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-foreground text-balance">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto text-pretty">
              Always eager to learn new technologies and expand my skill set. Currently exploring advanced AI
              techniques, blockchain development, and cloud computing.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
