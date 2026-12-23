import { Injectable, inject } from '@angular/core';
import { Resume } from './resume.model';
import { LanguageService } from '../language/language.service';

/**
 * Selects a resume using the active language from {@link LanguageService}
 * and requests a PDF download in the browser.
 *
 * @export
 * @class ResumeService
 */
@Injectable({
  providedIn: 'root'
})
export class ResumeService {

  /**
   * Service used to retrieve the active language.
   * @private
   * @type {LanguageService}
   */
  private readonly languageService = inject(LanguageService);

  /**
   * Array of available resumes, each associated with a language code.
   * 
   * @private
   * @type {Resume[]}
   */
  private resumes = [
    new Resume(1, 'Luis Rodriguez\'s resume', 'en', '/resume/resume_en.pdf'),
    new Resume(2, 'El Curriculum de Luis Rodriguez', 'es', '/resume/resume_es.pdf'),
  ];

  /**
   * Resume selected at initialization or at the most recent download request.
   *
   * @private
   * @type {Resume}
   */
  private currentResume: Resume;

  /**
   * Creates an instance of ResumeService.
   *
   * Selects the resume for the active language or falls back to the
   * first available resume if no language code matches.
   */
  constructor() { 
    const lang = this.languageService.getCurrentLanguage().getCode(); // get current language
    this.currentResume = this.resumes.find(resume => resume.getLanguageCode() === lang) || this.resumes[0];
  }

  /**
   * Requests a PDF download for the currently active language.
   *
   * Checks the language again on each request and falls back to the
   * first available resume if no language code matches. Clicks a temporary
   * anchor using the selected resume's file path and suggested filename.
   */
  downloadResume(): void {
    const lang = this.languageService.getCurrentLanguage().getCode(); // get current language
    this.currentResume = this.resumes.find(resume => resume.getLanguageCode() === lang) || this.resumes[0];
    const link = document.createElement('a');
    link.href = this.currentResume.getFilePath(); // Path to your PDF file
    link.download = this.currentResume.getName(); // Name of the downloaded file
    link.click();
  }

}