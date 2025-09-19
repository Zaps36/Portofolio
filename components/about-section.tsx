"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Code, Lightbulb } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12 text-balance">About Me</h2>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                I'm currently in Semester 5 studying Computer Science at Bina Nusantara University. I enjoy creating
                meaningful applications that solve real-world problems, ranging from IoT solutions to AI-powered apps.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                I thrive in collaborative environments and love exploring new technologies, from AI and Web3 to mobile
                and IoT. My goal is to bridge the gap between innovative technology and practical solutions that make a
                difference.
              </p>
            </div>

            <div className="space-y-4">
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Education</h3>
                      <p className="text-muted-foreground">Binusian 2027 – Bachelor of Computer Science</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Code className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Focus Areas</h3>
                      <p className="text-muted-foreground">Web Development, AI/ML, IoT, Web3</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Lightbulb className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Passion</h3>
                      <p className="text-muted-foreground">Building impactful digital products</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
