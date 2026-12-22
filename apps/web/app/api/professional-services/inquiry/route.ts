import { inquiryConfig, submitProfessionalInquiry } from '../../../professional-services/inquiry-delivery';

export const runtime = 'nodejs';
export async function POST(request: Request) {
  return submitProfessionalInquiry(request, inquiryConfig());
}
