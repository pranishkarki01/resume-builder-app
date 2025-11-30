"use client"

import { useState } from "react"
import { ResumeQuestions } from "@/components/resume-questions"
import { ResumePreview } from "@/components/resume-preview"

export interface ResumeData {
  fullName: string
  jobTitle: string
  email: string
  phone: string
  location: string
  summary: string
  experience: Array<{
    id: string
    company: string
    position: string
    duration: string
    description: string
  }>
  education: Array<{
    id: string
    school: string
    degree: string
    field: string
    year: string
  }>
  skills: string[]
}

export default function Home() {
  const [resumeBuilt, setResumeBuilt] = useState(false)
  const [resumeData, setResumeData] = useState<ResumeData>({
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    experience: [],
    education: [],
    skills: [],
  })

  return (
    <main className="min-h-screen bg-gradient-to-br from-accent/5 via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-primary mb-2">Resume Builder</h1>
          <p className="text-muted-foreground">Answer a few questions and build your professional resume</p>
        </div>

        {!resumeBuilt ? (
          <ResumeQuestions
            resumeData={resumeData}
            setResumeData={setResumeData}
            onBuildResume={() => setResumeBuilt(true)}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ResumePreview resumeData={resumeData} />
            </div>
            <div className="flex flex-col justify-center">
              <button
                onClick={() => setResumeBuilt(false)}
                className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-colors"
              >
                Edit Information
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
