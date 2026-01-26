import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

interface ServiceImage {
  primary: string;
  banner: string;
  thumbnail: string;
  gallery: string[];
}

interface ServiceFeature {
  title: string;
  description: string;
  icon: string;
}

interface ServiceProcedure {
  name: string;
  description: string;
  duration: string;
  preparation?: string;
}

interface ServiceStats {
  successRate: string;
  patientsTreated: string;
  yearsExperience: string;
  satisfactionRate: string;
  specialists?: string;
}

interface ServiceMeta {
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
}

interface ServiceFAQ {
  question: string;
  answer: string;
}

interface ConsultationInfo {
  duration: string;
  preparation?: string;
  followUp: string;
  emergencyContact?: string;
}

interface IDoctorService {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  detailedDescription: string;
  icon: string;
  images: ServiceImage;
  features: ServiceFeature[];
  conditionsTreated: string[];
  procedures: ServiceProcedure[];
  doctors: string[];
  stats: ServiceStats;
  meta: ServiceMeta;
  faqs: ServiceFAQ[];
  consultationInfo: ConsultationInfo;
  isActive: boolean;
  order: number;
  category:
    | "specialty"
    | "department"
    | "diagnostic"
    | "treatment"
    | "surgery";
  createdAt?: string;
  updatedAt?: string;
  formattedStats?: {
    successRate: string;
    patientsTreated: string;
    yearsExperience: string;
    satisfactionRate: string;
    specialists: string | null;
  };
}

const updateService = async (
  url: string,
  { arg }: { arg: IDoctorService },
) => {
  const { _id, ...restArg } = arg;

  const response = await axios.patch(
    `/doctor-service/${_id}`,
    restArg,
  );

  return response.data;
};

export function usePatchUpdateService() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/doctor-service`,
    updateService,
  );

  return {
    updateService: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
