import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ResumeService } from '../../../core/resume/resume.service';
import { MatButton } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Displays a button for downloading the resume PDF.
 *
 * Delegates the selection and download of the resume for the active
 * language to {@link ResumeService}.
 */
@Component({
  selector: 'app-download-resume-button',
  imports: [MatButton, TranslatePipe],
  templateUrl: './download-resume-button.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './download-resume-button.scss'
})
export class DownloadResumeButton {

  /** Service that selects and downloads the resume. */
  private readonly resumeService = inject(ResumeService);

  /**
   * Creates an instance of the DownloadResumeButton component.
   */
  constructor() {}

  /**
   * Requests a resume download through {@link ResumeService}.
   */
  public requestResume(): void {
    this.resumeService.downloadResume();
  }

}