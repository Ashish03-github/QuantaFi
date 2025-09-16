import { usePlaidEmitter } from 'react-native-plaid-link-sdk';

const usePlaidEvents = (onEvent?: (event: any) => void) => {
    usePlaidEmitter((event) => {
        console.log('Plaid Event:', event);
        if (onEvent) {
            onEvent(event);
        }
    });
};

export default usePlaidEvents;
