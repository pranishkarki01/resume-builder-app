"use client"

import type { ResumeData } from "@/app/page"
import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

interface ResumePreviewProps {
  resumeData: ResumeData
}

export function ResumePreview({ resumeData }: ResumePreviewProps) {
  return (
    <div className="sticky top-8 h-fit">
      <Card className="bg-white shadow-2xl overflow-hidden border-0">
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-8">
          <h1 className="text-4xl font-bold mb-1 text-balance">{resumeData.fullName}</h1>
          <p className="text-lg text-white/90 mb-4">{resumeData.jobTitle}</p>
          <div className="flex flex-wrap gap-4 text-sm text-white/80">
            <div className="flex items-center gap-1">
              <Mail size={14} />
              {resumeData.email}
            </div>
            <div className="flex items-center gap-1">
              <Phone size={14} />
              {resumeData.phone}
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              {resumeData.location}
            </div>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Summary */}
          {resumeData.summary && (
            <div>
              <h2 className="text-xl font-bold text-primary mb-2 border-b-2 border-primary pb-2">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-sm text-foreground leading-relaxed">{resumeData.summary}</p>
            </div>
          )}

          {/* Experience */}
          {resumeData.experience.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-accent mb-3 border-b-2 border-accent pb-2">EXPERIENCE</h2>
              <div className="space-y-4">
                {resumeData.experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-foreground">{exp.position}</p>
                        <p className="text-sm text-muted-foreground font-semibold">{exp.company}</p>
                      </div>
                      <span className="text-xs text-muted-foreground font-semibold">{exp.duration}</span>
                    </div>
                    <p className="text-sm text-foreground mt-1">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resumeData.education.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-primary mb-3 border-b-2 border-primary pb-2">EDUCATION</h2>
              <div className="space-y-4">
                {resumeData.education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-bold text-foreground">{edu.degree}</p>
                        <p className="text-sm text-muted-foreground font-semibold">{edu.school}</p>
                        <p className="text-sm text-muted-foreground">{edu.field}</p>
                      </div>
                      <span className="text-xs text-muted-foreground font-semibold">{edu.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {resumeData.skills.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-accent mb-3 border-b-2 border-accent pb-2">SKILLS</h2>
              <div className="flex flex-wrap gap-2">
                {resumeData.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
