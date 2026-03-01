import React, { useEffect } from 'react';
import { NativeModules, Button , NativeEventEmitter} from 'react-native';
import { View } from 'react-native';

const NewModuleButton = () => {
    const { CalendarModule } = NativeModules;

    useEffect(() => {
    const eventEmitter = new NativeEventEmitter(NativeModules.CalendarModule);
    let eventListener = eventEmitter.addListener('CalendarEvent', event => {
      console.log(event) // "someValue"
    });
    let callbackEventListener = eventEmitter.addListener('CalendarCallbackEvent', event => {
      console.log(event) // "someValue"
    });
    let promiseEventListener = eventEmitter.addListener('CalendarPromiseEvent', event => {
      console.log(event) // "someValue"
    });

    // Removes the listener once unmounted
    return () => {
      eventListener.remove();
      callbackEventListener.remove();
      promiseEventListener.remove();
    };
  }, []);

    const onPress = () => {
        CalendarModule.createCalendarEvent('testName', 'testLocation');
    };

    const onPressCallback = () => {
        console.log("Calling native module with callback...");
        CalendarModule.createCalenderCallback((response: string) => {
            console.log("Received response from native module:", response);
        });
    };

    const onPressPromise = () => {
        console.log("Calling native module with promise...");
        CalendarModule.createCalenderPromise().then((response: string) => {
            console.log("Received response promise from native module:", response);
        }).catch((error: any) => {
            console.log("Error from native module:", error);
        });
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}   >
            <Button
            title="Click to invoke your native module!"
            color="#841584"
            onPress={onPress}
        />
         <Button
            title="module callback!"
            color="#841584"
            onPress={onPressCallback}
        />
        <Button
            title="module promise!"
            color="#841584"
            onPress={onPressPromise}
        />
        </View>
    );
};

export default NewModuleButton;