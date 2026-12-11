import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/hr";

dayjs.extend(relativeTime);

export const formatRegistrationDate = (createdAt) => {

    if (!createdAt || !dayjs(createdAt).isValid()) {
        return "Nepoznato";
    }

    return dayjs(createdAt).format("DD.MM.YYYY.");
};

export const getAccountAge = (createdAt) => {

    if (!createdAt || !dayjs(createdAt).isValid()) {
        return null;
    }

    return dayjs(createdAt).locale("hr").fromNow();
};

export const isOldUnverifiedAccount = (createdAt, emailVerified) => {

    if (emailVerified || !createdAt || !dayjs(createdAt).isValid()) {
        return false;
    }

    return dayjs().diff(dayjs(createdAt), "month") >= 6;
};