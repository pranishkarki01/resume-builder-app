"use client"

import { useState } from "react"
import type { ResumeData } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { ChevronDown, Plus, Trash2 } from "lucide-react"

interface ResumeFormProps {
  resumeData: ResumeData
  setResumeData: (data: ResumeData) => void
}

export function ResumeForm({ resumeData, setResumeData }: ResumeFormProps) {
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean
  }>({
    personal: true,
    experience: true,
    education: true,
    skills: true,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const updateField = (field: keyof ResumeData, value: any) => {
    setResumeData({ ...resumeData, [field]: value })
  }

  const addExperience = () => {
    setResumeData({
      ...resumeData,
      experience: [
        ...resumeData.experience,
        {
          id: Date.now().toString(),
          company: "Company Name",
          position: "Job Title",
          duration: "2023 - Present",
          description: "Describe your responsibilities",
        },
      ],
    })
  }

  const updateExperience = (id: string, field: string, value: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    })
  }

  const removeExperience = (id: string) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((exp) => exp.id !== id),
    })
  }

  const addEducation = () => {
    setResumeData({
      ...resumeData,
      education: [
        ...resumeData.education,
        {
          id: Date.now().toString(),
          school: "School Name",
          degree: "Degree",
          field: "Field of Study",
          year: "2024",
        },
      ],
    })
  }

  const updateEducation = (id: string, field: string, value: string) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    })
  }

  const removeEducation = (id: string) => {
    setResumeData({
      ...resumeData,
      education: resumeData.education.filter((edu) => edu.id !== id),
    })
  }

  const updateSkills = (value: string) => {
    setResumeData({
      ...resumeData,
      skills: value.split(",").map((s) => s.trim()),
    })
  }

  return (
    <div className="space-y-4 overflow-y-auto max-h-[90vh]">
      {/* Personal Information */}
      <Card className="border-2 border-primary/20 overflow-hidden">
        <button
          onClick={() => toggleSection("personal")}
          className="w-full flex items-center justify-between p-4 hover:bg-primary/5 transition-colors"
        >
          <h2 className="text-lg font-bold text-primary">Personal Information</h2>
          <ChevronDown
            size={20}
            className={`text-primary transition-transform ${expandedSections.personal ? "" : "-rotate-90"}`}
          />
        </button>
        {expandedSections.personal && (
          <div className="px-4 pb-4 space-y-4 border-t border-primary/10">
            <div>
              <Label className="text-primary font-semibold">Full Name</Label>
              <Input
                value={resumeData.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Enter your full name"
                className="border-primary/20 focus:border-primary"
              />
            </div>
            <div>
              <Label className="text-primary font-semibold">Job Title</Label>
              <Input
                value={resumeData.jobTitle}
                onChange={(e) => updateField("jobTitle", e.target.value)}
                placeholder="e.g. Product Designer"
                className="border-primary/20 focus:border-primary"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-primary font-semibold">Email</Label>
                <Input
                  value={resumeData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="your@email.com"
                  className="border-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <Label className="text-primary font-semibold">Phone</Label>
                <Input
                  value={resumeData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="border-primary/20 focus:border-primary"
                />
              </div>
            </div>
            <div>
              <Label className="text-primary font-semibold">Location</Label>
              <Input
                value={resumeData.location}
                onChange={(e) => updateField("location", e.target.value)}
                placeholder="City, State"
                className="border-primary/20 focus:border-primary"
              />
            </div>
            <div>
              <Label className="text-primary font-semibold">Professional Summary</Label>
              <textarea
                value={resumeData.summary}
                onChange={(e) => updateField("summary", e.target.value)}
                placeholder="Brief description of your professional background"
                className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                rows={3}
              />
            </div>
          </div>
        )}
      </Card>

      {/* Experience */}
      <Card className="border-2 border-accent/20 overflow-hidden">
        <button
          onClick={() => toggleSection("experience")}
          className="w-full flex items-center justify-between p-4 hover:bg-accent/5 transition-colors"
        >
          <h2 className="text-lg font-bold text-accent">Experience</h2>
          <ChevronDown
            size={20}
            className={`text-accent transition-transform ${expandedSections.experience ? "" : "-rotate-90"}`}
          />
        </button>
        {expandedSections.experience && (
          <div className="px-4 pb-4 space-y-4 border-t border-accent/10">
            {resumeData.experience.map((exp, idx) => (
              <div key={exp.id} className="p-3 bg-accent/5 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-foreground">Experience {idx + 1}</h3>
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="text-destructive hover:bg-destructive/10 p-1 rounded"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs text-muted-foreground">Company</Label>
                    <Input
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                      placeholder="Company Name"
                      className="text-sm border-primary/20"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Position</Label>
                    <Input
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                      placeholder="Job Title"
                      className="text-sm border-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Duration</Label>
                  <Input
                    value={exp.duration}
                    onChange={(e) => updateExperience(exp.id, "duration", e.target.value)}
                    placeholder="2023 - Present"
                    className="text-sm border-primary/20"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Description</Label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                    placeholder="Describe your responsibilities"
                    className="w-full px-2 py-1 text-sm border border-primary/20 rounded focus:outline-none focus:border-primary"
                    rows={2}
                  />
                </div>
              </div>
            ))}
            <Button onClick={addExperience} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              <Plus size={16} className="mr-2" />
              Add Experience
            </Button>
          </div>
        )}
      </Card>

      {/* Education */}
      <Card className="border-2 border-primary/20 overflow-hidden">
        <button
          onClick={() => toggleSection("education")}
          className="w-full flex items-center justify-between p-4 hover:bg-primary/5 transition-colors"
        >
          <h2 className="text-lg font-bold text-primary">Education</h2>
          <ChevronDown
            size={20}
            className={`text-primary transition-transform ${expandedSections.education ? "" : "-rotate-90"}`}
          />
        </button>
        {expandedSections.education && (
          <div className="px-4 pb-4 space-y-4 border-t border-primary/10">
            {resumeData.education.map((edu, idx) => (
              <div key={edu.id} className="p-3 bg-primary/5 rounded-lg space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-foreground">Education {idx + 1}</h3>
                  <button
                    onClick={() => removeEducation(edu.id)}
                    className="text-destructive hover:bg-destructive/10 p-1 rounded"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">School/University</Label>
                  <Input
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                    placeholder="School Name"
                    className="text-sm border-primary/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs text-muted-foreground">Degree</Label>
                    <Input
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                      placeholder="Bachelor/Master"
                      className="text-sm border-primary/20"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Field of Study</Label>
                    <Input
                      value={edu.field}
                      onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                      placeholder="Field"
                      className="text-sm border-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Graduation Year</Label>
                  <Input
                    value={edu.year}
                    onChange={(e) => updateEducation(edu.id, "year", e.target.value)}
                    placeholder="2024"
                    className="text-sm border-primary/20"
                  />
                </div>
              </div>
            ))}
            <Button onClick={addEducation} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus size={16} className="mr-2" />
              Add Education
            </Button>
          </div>
        )}
      </Card>

      {/* Skills */}
      <Card className="border-2 border-accent/20 overflow-hidden">
        <button
          onClick={() => toggleSection("skills")}
          className="w-full flex items-center justify-between p-4 hover:bg-accent/5 transition-colors"
        >
          <h2 className="text-lg font-bold text-accent">Skills</h2>
          <ChevronDown
            size={20}
            className={`text-accent transition-transform ${expandedSections.skills ? "" : "-rotate-90"}`}
          />
        </button>
        {expandedSections.skills && (
          <div className="px-4 pb-4 space-y-4 border-t border-accent/10">
            <textarea
              value={resumeData.skills.join(", ")}
              onChange={(e) => updateSkills(e.target.value)}
              placeholder="Enter skills separated by commas (e.g. Figma, UI Design, Prototyping)"
              className="w-full px-3 py-2 border border-accent/20 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              rows={4}
            />
            <p className="text-xs text-muted-foreground">Tip: Separate each skill with a comma</p>
          </div>
        )}
      </Card>
    </div>
  )
}
