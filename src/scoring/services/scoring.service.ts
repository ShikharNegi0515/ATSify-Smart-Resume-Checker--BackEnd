import { Injectable } from '@nestjs/common';
import { KeywordExtractorService } from '../../keyword-extractor/services/keyword-extractor.service';
import { ScoringResult, ScoreBreakdown } from '../interfaces/scoring-result.interface';
import { MatcherService } from './matcher.service';

@Injectable()
export class ScoringService {
  constructor(
    private readonly matcherService: MatcherService,
    private readonly keywordExtractorService: KeywordExtractorService,
  ) {}

  calculateScore(
    resumeText: string,
    resumeKeywords: string[],
    jobDescription: string,
  ): ScoringResult {
    const jdExtraction = this.keywordExtractorService.extractKeywords(jobDescription);
    const jdKeywords = jdExtraction.keywords;

    const lowerResume = resumeText.toLowerCase();
    const lowerJd = jobDescription.toLowerCase();

    // 1. Skills Match (25%)
    const { matchedKeywords, missingKeywords, skillsMatchScore } = this.calculateSkillsMatch(jdKeywords, resumeKeywords);

    // 2. Semantic Relevance (30%)
    const semanticRelevanceScore = this.calculateSemanticRelevance(lowerResume, lowerJd);

    // 3. Experience Relevance (15%)
    const experienceRelevanceScore = this.calculateExperienceRelevance(lowerResume, lowerJd);

    // 4. Project Relevance (10%)
    const projectRelevanceScore = this.calculateProjectRelevance(lowerResume, jdKeywords);

    // 5. Resume Completeness (5%)
    const resumeCompletenessScore = this.calculateResumeCompleteness(lowerResume);

    // 6. Achievement Impact (5%)
    const achievementImpactScore = this.calculateAchievementImpact(lowerResume);

    // 7. ATS Format Quality (5%)
    const formattingQualityScore = this.calculateFormattingQuality(lowerResume);

    // 8. Education & Certifications (5%)
    const educationAndCertificationsScore = this.calculateEducation(lowerResume, lowerJd);

    // Calculate final weighted score
    const atsScore = Math.round(
      (skillsMatchScore * 0.25) +
      (semanticRelevanceScore * 0.30) +
      (experienceRelevanceScore * 0.15) +
      (projectRelevanceScore * 0.10) +
      (resumeCompletenessScore * 0.05) +
      (achievementImpactScore * 0.05) +
      (formattingQualityScore * 0.05) +
      (educationAndCertificationsScore * 0.05)
    );

    const scoreBreakdown: ScoreBreakdown = {
      skillsMatch: Math.round(skillsMatchScore),
      semanticRelevance: Math.round(semanticRelevanceScore),
      experienceRelevance: Math.round(experienceRelevanceScore),
      projectRelevance: Math.round(projectRelevanceScore),
      resumeCompleteness: Math.round(resumeCompletenessScore),
      achievementImpact: Math.round(achievementImpactScore),
      formattingQuality: Math.round(formattingQualityScore),
      educationAndCertifications: Math.round(educationAndCertificationsScore),
    };

    const strengths = this.generateStrengths(scoreBreakdown);
    const weaknesses = this.generateWeaknesses(scoreBreakdown);
    const suggestions = this.generateSuggestions(weaknesses, missingKeywords);

    return {
      atsScore,
      scoreBreakdown,
      strengths,
      weaknesses,
      matchedKeywords,
      missingKeywords,
      suggestions,
    };
  }

  private calculateSkillsMatch(jdKeywords: string[], resumeKeywords: string[]) {
    if (jdKeywords.length === 0) return { matchedKeywords: [], missingKeywords: [], skillsMatchScore: 100 };

    const matchedKeywords: string[] = [];
    const missingKeywords: string[] = [];
    let matchScoreSum = 0;

    for (const jdKeyword of jdKeywords) {
      const match = this.matcherService.matchKeyword(jdKeyword, resumeKeywords);
      if (match) {
        matchedKeywords.push(jdKeyword);
        matchScoreSum += match.score;
      } else {
        missingKeywords.push(jdKeyword);
      }
    }

    const skillsMatchScore = Math.min(100, (matchScoreSum / jdKeywords.length) * 100);
    return { matchedKeywords, missingKeywords, skillsMatchScore };
  }

  private calculateSemanticRelevance(resumeText: string, jdText: string): number {
    const tokenize = (text: string) => text.replace(/[^\w\s]/g, '').split(/\s+/).filter(w => w.length > 3);
    const jdTokens = new Set(tokenize(jdText));
    const resumeTokens = new Set(tokenize(resumeText));

    if (jdTokens.size === 0) return 100;

    let overlap = 0;
    jdTokens.forEach(token => {
      if (resumeTokens.has(token)) overlap++;
    });

    const score = (overlap / jdTokens.size) * 100;
    return Math.min(100, score * 1.5); // Boost semantic overlap
  }

  private calculateExperienceRelevance(resumeText: string, jdText: string): number {
    const expRegex = /(\d+)\+?\s*(years?|yrs?)/i;
    const jdExpMatch = jdText.match(expRegex);
    const resExpMatch = resumeText.match(expRegex);

    if (!jdExpMatch) return 100; // No specific experience requested

    const jdYears = parseInt(jdExpMatch[1], 10);
    let resYears = 0;

    // Find the max years of experience mentioned in resume
    const resMatches = [...resumeText.matchAll(/(\d+)\+?\s*(years?|yrs?)/gi)];
    if (resMatches.length > 0) {
      resYears = Math.max(...resMatches.map(m => parseInt(m[1], 10)));
    }

    if (resYears >= jdYears) return 100;
    if (resYears === 0) return 30; // Mentioned no years but jd requested some

    return Math.max(0, (resYears / jdYears) * 100);
  }

  private calculateProjectRelevance(resumeText: string, jdKeywords: string[]): number {
    const projectSectionIdx = resumeText.search(/projects?|portfolio/i);
    if (projectSectionIdx === -1) return 20; // No project section

    const projectText = resumeText.slice(projectSectionIdx, projectSectionIdx + 1000);
    let keywordHits = 0;
    jdKeywords.forEach(kw => {
      if (projectText.includes(kw.toLowerCase())) keywordHits++;
    });

    if (jdKeywords.length === 0) return 100;
    const score = (keywordHits / Math.min(5, jdKeywords.length)) * 100;
    return Math.min(100, score + 40); // Base score for having a project section
  }

  private calculateResumeCompleteness(resumeText: string): number {
    const elements = [
      /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}/i, // Email
      /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/, // Phone
      /linkedin\.com/i,
      /github\.com/i,
      /\bskills\b/i,
      /\bexperience\b|\bemployment\b|\bwork history\b/i,
      /\bprojects?\b/i,
      /\beducation\b/i,
    ];

    let found = 0;
    elements.forEach(regex => {
      if (regex.test(resumeText)) found++;
    });

    return (found / elements.length) * 100;
  }

  private calculateAchievementImpact(resumeText: string): number {
    const metricRegex = /\b(\d{1,3}%|\$\d+[MK]?|\d+x)\b/g;
    const matches = resumeText.match(metricRegex);
    if (!matches) return 30;

    const score = matches.length * 15; // 15 points per metric found
    return Math.min(100, 30 + score);
  }

  private calculateFormattingQuality(resumeText: string): number {
    const sections = [
      /\bskills\b/i,
      /\bexperience\b|\bemployment\b|\bwork history\b/i,
      /\beducation\b/i,
    ];

    let score = 40; // Base score
    sections.forEach(regex => {
      if (regex.test(resumeText)) score += 20;
    });

    return Math.min(100, score);
  }

  private calculateEducation(resumeText: string, jdText: string): number {
    const eduKeywords = ['bachelor', 'master', 'b.s.', 'b.a.', 'm.s.', 'phd', 'degree', 'university'];
    const hasJdEdu = eduKeywords.some(kw => jdText.includes(kw));
    const hasResEdu = eduKeywords.some(kw => resumeText.includes(kw));

    if (!hasJdEdu) return 100; // Not strictly required in JD
    if (hasResEdu) return 100; // JD asked and Resume has it
    return 50; // JD asked but Resume might not have explicitly matching common terms
  }

  private generateStrengths(breakdown: ScoreBreakdown): string[] {
    const strengths: string[] = [];
    if (breakdown.skillsMatch >= 80) strengths.push('Strong alignment with required technical and soft skills.');
    if (breakdown.experienceRelevance >= 80) strengths.push('Years of experience match or exceed the job requirements.');
    if (breakdown.achievementImpact >= 70) strengths.push('Good use of quantifiable metrics and measurable achievements.');
    if (breakdown.resumeCompleteness >= 90) strengths.push('Resume is highly complete and includes all essential sections.');
    return strengths.length ? strengths : ['Resume highlights some relevant qualifications.'];
  }

  private generateWeaknesses(breakdown: ScoreBreakdown): string[] {
    const weaknesses: string[] = [];
    if (breakdown.skillsMatch < 60) weaknesses.push('Lacks several key skills mentioned in the job description.');
    if (breakdown.achievementImpact < 50) weaknesses.push('Missing quantifiable metrics (percentages, numbers, dollar amounts) in work history.');
    if (breakdown.resumeCompleteness < 70) weaknesses.push('Missing important resume sections like LinkedIn, GitHub, or Contact Info.');
    if (breakdown.projectRelevance < 60) weaknesses.push('Project section does not clearly demonstrate the required technologies.');
    return weaknesses.length ? weaknesses : ['No major weaknesses identified.'];
  }

  private generateSuggestions(weaknesses: string[], missingKeywords: string[]): string[] {
    const suggestions: string[] = [...weaknesses];
    if (missingKeywords.length > 0) {
      const topMissing = missingKeywords.slice(0, 5).join(', ');
      suggestions.push(`Consider adding these missing keywords if you have experience with them: ${topMissing}.`);
    }
    return suggestions.length ? suggestions : ['Your resume is highly optimized for this role.'];
  }
}
