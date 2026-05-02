#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>
#include <IRremote.h>

// WiFi credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Server details
const char* serverUrl = "http://your-django-server.com/api/bus-data/";

// IR Sensor pins
const int IR_SENSOR_PIN = 13;  // Change according to your wiring
const int BUS_ID_PIN = 12;     // Pin to identify different buses

// Variables
int busId = 0;
int lastDetectionTime = 0;
bool isBusPresent = false;

// Create IR receiver object
IRrecv irrecv(IR_SENSOR_PIN);
decode_results results;

void setup() {
  Serial.begin(115200);
  
  // Initialize IR receiver
  irrecv.enableIRIn();
  
  // Read bus ID from pin
  busId = digitalRead(BUS_ID_PIN);
  
  // Connect to WiFi
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Connected");
}

void loop() {
  // Check for IR signal
  if (irrecv.decode(&results)) {
    // Process IR signal
    processIRSignal(results.value);
    irrecv.resume();
  }
  
  // Check if bus is present
  if (isBusPresent && (millis() - lastDetectionTime > 5000)) {
    isBusPresent = false;
    sendBusData(false);
  }
  
  delay(100);
}

void processIRSignal(unsigned long signal) {
  // Process different IR signals
  switch(signal) {
    case 0xFF629D:  // Example IR code for bus arrival
      isBusPresent = true;
      lastDetectionTime = millis();
      sendBusData(true);
      break;
      
    case 0xFF22DD:  // Example IR code for bus departure
      isBusPresent = false;
      sendBusData(false);
      break;
  }
}

void sendBusData(bool isArrival) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");
    
    // Create JSON payload
    StaticJsonDocument<200> doc;
    doc["bus_id"] = busId;
    doc["is_arrival"] = isArrival;
    doc["timestamp"] = millis();
    
    String jsonString;
    serializeJson(doc, jsonString);
    
    // Send POST request
    int httpResponseCode = http.POST(jsonString);
    
    if (httpResponseCode > 0) {
      String response = http.getString();
      Serial.println("HTTP Response code: " + String(httpResponseCode));
      Serial.println(response);
    } else {
      Serial.println("Error on sending POST: " + String(httpResponseCode));
    }
    
    http.end();
  }
} 