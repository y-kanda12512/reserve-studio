import { createContext } from "react";

type CurrentUserInfoContext = {
    currentUserInfo: null;
};

const CurrentUserInfoContext = createContext<CurrentUserInfoContext | undefined>(undefined);
