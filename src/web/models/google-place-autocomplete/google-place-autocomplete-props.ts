import { GooglePlaceSelection } from "./google-place-selection";

export interface GooglePlaceAutocompleteProps {
    onUnavailable?: () => void;
    disabled?: boolean;

    onPlaceSelected:
    (
        place:
            GooglePlaceSelection,
    ) => void;
}