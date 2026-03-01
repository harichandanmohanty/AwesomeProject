package com.awesomeproject

import android.util.Log
import com.facebook.react.bridge.Callback
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule

class CalendarModule(reactContext: ReactApplicationContext) :
        ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "CalendarModule"
    }

    @ReactMethod
    fun createCalendarEvent(name: String, location: String) {
        Log.d("CalendarModule", "Create event called with name: $name and location: $location")
        sendEvent(reactApplicationContext, "CalendarEvent", "Event created: $name at $location")
    }

    @ReactMethod
    fun createCalenderCallback(callback: Callback) {
        Log.d("CalendarModule", "CallbackEvent")
        callback.invoke("Passing my name$callback from native module to JavaScript! ")
        sendEvent(reactApplicationContext, "CalendarCallbackEvent", "Callback event fired!")
    }

    @ReactMethod
    fun createCalenderPromise(promise: Promise) {
        Log.d("CalendarModule", "PromiseEvent")
        try {
            promise.resolve("Passing my name promise $promise from native module to JavaScript! ")
            sendEvent(reactApplicationContext, "CalendarPromiseEvent", "Promise event fired!")
        } catch (e: Throwable) {
            promise.reject("Create Event error")
        }
    }

    private fun sendEvent(reactContext: ReactContext, eventName: String, params: String) {
        reactContext
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                .emit(eventName, params)
    }
}
