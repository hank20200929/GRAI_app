export type ViewState = 'home' | 'grai' | 'scenarios';

export interface GraiFormData {
  goal: string;
  target: number;
  actual: number;
  resultDesc: string;
  why1: string;
  why2: string;
  why3: string;
  why4: string;
  rootCause: string;
  start: string;
  stop: string;
  continue: string;
}

export const INITIAL_FORM_DATA: GraiFormData = {
  goal: '',
  target: 100,
  actual: 0,
  resultDesc: '',
  why1: '',
  why2: '',
  why3: '',
  why4: '',
  rootCause: '',
  start: '',
  stop: '',
  continue: ''
};