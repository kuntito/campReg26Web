import { create } from "zustand";
import { createCamperRegFormSlice, CampersRegFormSlice } from "./slices/regFormSlice";
import { createRegCamperSlice, RegCamperSlice } from "./slices/reqCamperSlice";
import { CamperProfileSlice, createCamperProfileSlice } from "./slices/camperProfileSlice";
import { createCamperRegStatusSlice, CamperRegStatusSlice } from "./slices/regStatusSlice";
import { createRegCoordSlice, RegCoordSlice } from "./slices/regCoordSlice";
import { CoordRegFormSlice, createCoordRegFormSlice } from "./slices/coordinatorRegFormSlice";
import { createAddPhoneNumberSlice, SliceAddPhoneNumber } from "./slices/sliceAddPhoneNumberSlice";
import { createSurveyFormDataSlice, SurveyFormDataSlice } from "./slices/surveyFormDataSlice";
import { createSubmitSurveySlice, SubmitSurveySlice } from "./slices/submitSurveySlice";

type AppStore = 
    CampersRegFormSlice 
    & RegCamperSlice
    & CamperProfileSlice
    & CamperRegStatusSlice
    & RegCoordSlice
    & CoordRegFormSlice
    & SliceAddPhoneNumber
    & SurveyFormDataSlice
    & SubmitSurveySlice;

const useAppStore = create<AppStore>()(
    (...args) => {
        const regFormSlice = createCamperRegFormSlice(...args);
        const regCamperSlice = createRegCamperSlice(...args);
        const camperProfileSlice = createCamperProfileSlice(...args);
        const regStatusSlice = createCamperRegStatusSlice(...args);
        const regCoordSlice = createRegCoordSlice(...args);
        const coordRegFormSlice = createCoordRegFormSlice(...args);
        const sliceAddPhoneNumber = createAddPhoneNumberSlice(...args);
        const surveyFormDataSlice = createSurveyFormDataSlice(...args);
        const submitSurveySlice = createSubmitSurveySlice(...args);
        
        return {
            ...regFormSlice,
            ...regCamperSlice,
            ...camperProfileSlice,
            ...regStatusSlice,
            ...regCoordSlice,
            ...coordRegFormSlice,
            ...sliceAddPhoneNumber,
            ...surveyFormDataSlice,
            ...submitSurveySlice,
        }
    }
)

export default useAppStore;