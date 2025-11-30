"use client"

import { useState } from "react"
import type { ResumeData } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Plus, Trash2 } from "lucide-react"

interface ResumeQuestionsProps {
  resumeData: ResumeData
  setResumeData: (data: ResumeData) => void
  onBuildResume: () => void
}

export function ResumeQuestions({ resumeData, setResumeData, onBuildResume }: ResumeQuestionsProps) {
  const [step, setStep] = useState(1)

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
          company: "",
          position: "",
          duration: "",
          description: "",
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
          school: "",
          degree: "",
          field: "",
          year: "",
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
    <div className="max-w-2xl mx-auto">
      {/* Step 1: Personal Information */}
      {step === 1 && (
        <Card className="p-8 border-2 border-primary/20">
          <h2 className="text-2xl font-bold text-primary mb-6">Let's Start with Your Basics</h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-primary mb-2">What is your full name?</label>
              <Input
                value={resumeData.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="e.g. Sarah Johnson"
                className="border-primary/20 focus:border-primary text-base"
              />
              <p className="text-xs text-muted-foreground mt-1">Example: Sarah Johnson</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">What is your current job title?</label>
              <Input
                value={resumeData.jobTitle}
                onChange={(e) => updateField("jobTitle", e.target.value)}
                placeholder="e.g. Product Designer"
                className="border-primary/20 focus:border-primary text-base"
              />
              <p className="text-xs text-muted-foreground mt-1">Example: Product Designer, Software Engineer</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">What is your email?</label>
                <Input
                  value={resumeData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="e.g. sarah@email.com"
                  type="email"
                  className="border-primary/20 focus:border-primary text-base"
                />
                <p className="text-xs text-muted-foreground mt-1">Example: sarah@email.com</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-primary mb-2">What is your phone number?</label>
                <Input
                  value={resumeData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="e.g. +1 (555) 123-4567"
                  className="border-primary/20 focus:border-primary text-base"
                />
                <p className="text-xs text-muted-foreground mt-1">Example: +1 (555) 123-4567</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Where are you located?</label>
              <Input
                value={resumeData.location}
                onChange={(e) => updateField("location", e.target.value)}
                placeholder="e.g. San Francisco, CA"
                className="border-primary/20 focus:border-primary text-base"
              />
              <p className="text-xs text-muted-foreground mt-1">Example: San Francisco, CA</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">
                Write a brief professional summary about yourself
              </label>
              <textarea
                value={resumeData.summary}
                onChange={(e) => updateField("summary", e.target.value)}
                placeholder="e.g. Creative and detail-oriented product designer with 5+ years of experience"
                className="w-full px-3 py-2 border border-primary/20 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-base"
                rows={3}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Example: Creative and detail-oriented product designer with 5+ years of experience
              </p>
            </div>
          </div>

          <div className="flex justify-between gap-4 mt-8">
            <Button onClick={() => setStep(1)} disabled className="px-6 py-2 rounded-lg opacity-50">
              Previous
            </Button>
            <Button
              onClick={() => setStep(2)}
              className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            >
              Next
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Experience */}
      {step === 2 && (
        <Card className="p-8 border-2 border-accent/20">
          <h2 className="text-2xl font-bold text-accent mb-6">Tell Us About Your Work Experience</h2>
          <p className="text-muted-foreground mb-6">Add your job positions and responsibilities</p>

          <div className="space-y-5">
            {resumeData.experience.map((exp, idx) => (
              <div key={exp.id} className="p-4 bg-accent/5 rounded-lg space-y-4 border border-accent/10">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-foreground">Experience #{idx + 1}</h3>
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="text-destructive hover:bg-destructive/10 p-1 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-accent mb-1">Company Name</label>
                  <Input
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                    placeholder="e.g. TechFlow Inc."
                    className="text-sm border-accent/20"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Example: TechFlow Inc.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-accent mb-1">Your Job Title</label>
                  <Input
                    value={exp.position}
                    onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                    placeholder="e.g. Senior Product Designer"
                    className="text-sm border-accent/20"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Example: Senior Product Designer</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-accent mb-1">Duration</label>
                  <Input
                    value={exp.duration}
                    onChange={(e) => updateExperience(exp.id, "duration", e.target.value)}
                    placeholder="e.g. 2022 - Present"
                    className="text-sm border-accent/20"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Example: 2022 - Present or 2020 - 2022</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-accent mb-1">What did you do in this role?</label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                    placeholder="e.g. Led design strategy for 3+ products, improving user engagement by 40%"
                    className="w-full px-2 py-1 text-sm border border-accent/20 rounded focus:outline-none focus:border-accent text-base"
                    rows={2}
                  />
                  <p className="text-xs text-muted-foreground mt-1">Example: Led design strategy for 3+ products</p>
                </div>
              </div>
            ))}

            <Button
              onClick={addExperience}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg"
            >
              <Plus size={16} className="mr-2" />
              Add Another Experience
            </Button>
          </div>

          <div className="flex justify-between gap-4 mt-8">
            <Button
              onClick={() => setStep(1)}
              className="px-6 py-2 border border-primary rounded-lg hover:bg-primary/5"
            >
              Previous
            </Button>
            <Button
              onClick={() => setStep(3)}
              className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            >
              Next
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: Education */}
      {step === 3 && (
        <Card className="p-8 border-2 border-primary/20">
          <h2 className="text-2xl font-bold text-primary mb-6">What About Your Education?</h2>
          <p className="text-muted-foreground mb-6">Add your degrees and certifications</p>

          <div className="space-y-5">
            {resumeData.education.map((edu, idx) => (
              <div key={edu.id} className="p-4 bg-primary/5 rounded-lg space-y-4 border border-primary/10">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-foreground">Education #{idx + 1}</h3>
                  <button
                    onClick={() => removeEducation(edu.id)}
                    className="text-destructive hover:bg-destructive/10 p-1 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">School/University Name</label>
                  <Input
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                    placeholder="e.g. State University"
                    className="text-sm border-primary/20"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Example: State University or MIT</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">What degree did you earn?</label>
                    <Input
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                      placeholder="e.g. Bachelor of Science"
                      className="text-sm border-primary/20"
                    />
                    <p className="text-xs text-muted-foreground mt-1">Example: Bachelor, Master, PhD</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">Field of Study</label>
                    <Input
                      value={edu.field}
                      onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                      placeholder="e.g. Computer Science"
                      className="text-sm border-primary/20"
                    />
                    <p className="text-xs text-muted-foreground mt-1">Example: Computer Science, Business</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Graduation Year</label>
                  <Input
                    value={edu.year}
                    onChange={(e) => updateEducation(edu.id, "year", e.target.value)}
                    placeholder="e.g. 2020"
                    className="text-sm border-primary/20"
                  />
                  <p className="text-xs text-muted-foreground mt-1">Example: 2020 or 2021</p>
                </div>
              </div>
            ))}

            <Button
              onClick={addEducation}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            >
              <Plus size={16} className="mr-2" />
              Add Another Education
            </Button>
          </div>

          <div className="flex justify-between gap-4 mt-8">
            <Button
              onClick={() => setStep(2)}
              className="px-6 py-2 border border-primary rounded-lg hover:bg-primary/5"
            >
              Previous
            </Button>
            <Button
              onClick={() => setStep(4)}
              className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            >
              Next
            </Button>
          </div>
        </Card>
      )}

      {/* Step 4: Skills */}
      {step === 4 && (
        <Card className="p-8 border-2 border-accent/20">
          <h2 className="text-2xl font-bold text-accent mb-6">What Are Your Key Skills?</h2>
          <p className="text-muted-foreground mb-6">List all your professional skills and competencies</p>

          <div>
            <label className="block text-sm font-semibold text-accent mb-3">
              Enter your skills (separated by commas)
            </label>
            <textarea
              value={resumeData.skills.join(", ")}
              onChange={(e) => updateSkills(e.target.value)}
              placeholder="e.g. UI Design, Figma, Prototyping, User Research, Wireframing"
              className="w-full px-4 py-3 border border-accent/20 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-base"
              rows={4}
            />
            <p className="text-xs text-muted-foreground mt-2">
              Example: UI Design, Figma, Prototyping, User Research, Wireframing
            </p>
          </div>

          <div className="flex justify-between gap-4 mt-8">
            <Button
              onClick={() => setStep(3)}
              className="px-6 py-2 border border-primary rounded-lg hover:bg-primary/5"
            >
              Previous
            </Button>
            <Button
              onClick={() => setStep(5)}
              className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg"
            >
              Next
            </Button>
          </div>
        </Card>
      )}

      {/* Step 5: Review & Build */}
      {step === 5 && (
        <Card className="p-8 border-2 border-primary/20">
          <h2 className="text-2xl font-bold text-primary mb-4">Review Your Information</h2>
          <p className="text-muted-foreground mb-6">Make sure everything looks good before building your resume</p>

          <div className="space-y-4 bg-primary/5 p-4 rounded-lg mb-8 max-h-96 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-primary">Full Name</p>
                <p className="text-foreground">{resumeData.fullName || "Not provided"}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Job Title</p>
                <p className="text-foreground">{resumeData.jobTitle || "Not provided"}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Email</p>
                <p className="text-foreground">{resumeData.email || "Not provided"}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Phone</p>
                <p className="text-foreground">{resumeData.phone || "Not provided"}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Location</p>
                <p className="text-foreground">{resumeData.location || "Not provided"}</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Experience Entries</p>
                <p className="text-foreground">{resumeData.experience.length} added</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Education Entries</p>
                <p className="text-foreground">{resumeData.education.length} added</p>
              </div>
              <div>
                <p className="font-semibold text-primary">Skills</p>
                <p className="text-foreground">{resumeData.skills.length} skills added</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between gap-4">
            <Button
              onClick={() => setStep(4)}
              className="px-6 py-2 border border-primary rounded-lg hover:bg-primary/5"
            >
              Previous
            </Button>
            <Button
              onClick={onBuildResume}
              className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold"
            >
              Build Resume
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
