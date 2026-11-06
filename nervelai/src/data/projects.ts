export interface IoTComponent {
  id: string;
  name: string;
  type:
    | "microcontroller"
    | "sensor"
    | "actuator"
    | "display"
    | "communication"
    | "power"
    | "passive";
  description: string;
  image: string;
  purchaseLinks: {
    platform: string;
    url: string;
    price: string;
    icon: string;
  }[];
  specs: Record<string, string>;
}

export interface SimulatorNode {
  id: string;
  componentId: string;
  label: string;
  type: string;
  x: number;
  y: number;
  pins: { id: string; label: string; type: "input" | "output" | "power" }[];
  state: Record<string, any>;
}

export interface SimulatorWire {
  id: string;
  from: { nodeId: string; pinId: string };
  to: { nodeId: string; pinId: string };
  active: boolean;
  color: string;
}

export interface ProjectStep {
  step: number;
  title: string;
  description: string;
  videoKeywords: string;
  duration: string;
  details: string[];
}

export interface IoTProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  category: string;
  tags: string[];
  image: string;
  components: IoTComponent[];
  simulatorNodes: SimulatorNode[];
  simulatorWires: SimulatorWire[];
  steps: ProjectStep[];
  howItWorks: string;
  circuitDescription: string;
  codeSnippet: string;
  totalCost: string;
  featured: boolean;
}

/* ─── Pre-seeded Components ─── */

const arduinoUno: IoTComponent = {
  id: "arduino-uno",
  name: "Arduino Uno R3",
  type: "microcontroller",
  description:
    "The classic microcontroller board based on ATmega328P. 14 digital I/O pins, 6 analog inputs, USB connection.",
  image: "/components/arduino-uno.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=arduino+uno+r3",
      price: "₹449",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=arduino+uno",
      price: "₹399",
      icon: "🛍️",
    },
    {
      platform: "Robu.in",
      url: "https://robu.in/?s=arduino+uno",
      price: "₹429",
      icon: "🔧",
    },
  ],
  specs: {
    Microcontroller: "ATmega328P",
    "Operating Voltage": "5V",
    "Digital I/O Pins": "14",
    "Analog Input Pins": "6",
    "Flash Memory": "32 KB",
    "Clock Speed": "16 MHz",
  },
};

const pirSensor: IoTComponent = {
  id: "pir-sensor",
  name: "PIR Motion Sensor (HC-SR501)",
  type: "sensor",
  description:
    "Passive Infrared sensor that detects motion by measuring changes in infrared radiation. Range up to 7m.",
  image: "/components/pir-sensor.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=HC-SR501+PIR+sensor",
      price: "₹65",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=pir+motion+sensor",
      price: "₹59",
      icon: "🛍️",
    },
  ],
  specs: {
    "Operating Voltage": "5V-20V",
    "Detection Range": "up to 7m",
    "Detection Angle": "120°",
    "Output Type": "Digital (HIGH/LOW)",
    "Delay Time": "0.3s–200s (adjustable)",
  },
};

const ledModule: IoTComponent = {
  id: "led-module",
  name: "LED Module (5mm)",
  type: "actuator",
  description: "Standard 5mm LED. Available in red, green, blue, yellow, white.",
  image: "/components/led.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=5mm+LED+kit",
      price: "₹99 (pack of 50)",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=5mm+led+assorted",
      price: "₹79",
      icon: "🛍️",
    },
  ],
  specs: {
    "Forward Voltage": "2V-3.3V",
    "Forward Current": "20mA",
    Diameter: "5mm",
    Colors: "Red, Green, Blue, Yellow, White",
  },
};

const resistor220: IoTComponent = {
  id: "resistor-220",
  name: "220Ω Resistor",
  type: "passive",
  description: "Standard 220 ohm resistor for current limiting with LEDs.",
  image: "/components/resistor.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=220+ohm+resistor",
      price: "₹49 (pack of 100)",
      icon: "🛒",
    },
  ],
  specs: {
    Resistance: "220Ω",
    Tolerance: "±5%",
    Power: "0.25W",
    Type: "Carbon Film",
  },
};

const breadboard: IoTComponent = {
  id: "breadboard",
  name: "Breadboard (830 Points)",
  type: "passive",
  description:
    "Solderless breadboard with 830 tie-points for prototyping circuits.",
  image: "/components/breadboard.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=breadboard+830",
      price: "₹89",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=breadboard",
      price: "₹79",
      icon: "🛍️",
    },
  ],
  specs: {
    "Tie Points": "830",
    Material: "ABS Plastic",
    "Bus Strips": "2",
    "Terminal Strips": "2",
  },
};

const jumperWires: IoTComponent = {
  id: "jumper-wires",
  name: "Jumper Wires (M-M, M-F, F-F)",
  type: "passive",
  description: "Assorted jumper wires for connecting components on breadboard.",
  image: "/components/jumper-wires.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=jumper+wires+arduino",
      price: "₹99 (40pcs)",
      icon: "🛒",
    },
  ],
  specs: {
    Length: "20cm",
    Types: "Male-Male, Male-Female, Female-Female",
    Quantity: "40 per set",
  },
};

const dht11: IoTComponent = {
  id: "dht11",
  name: "DHT11 Temperature & Humidity Sensor",
  type: "sensor",
  description:
    "Digital temperature and humidity sensor with calibrated output.",
  image: "/components/dht11.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=DHT11+sensor",
      price: "₹79",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=dht11",
      price: "₹69",
      icon: "🛍️",
    },
  ],
  specs: {
    "Temperature Range": "0-50°C",
    "Humidity Range": "20-90% RH",
    Accuracy: "±2°C / ±5% RH",
    "Operating Voltage": "3.3V-5V",
    Interface: "Single-wire digital",
  },
};

const lcd16x2: IoTComponent = {
  id: "lcd-16x2",
  name: "16x2 LCD Display (I2C)",
  type: "display",
  description:
    "16 column by 2 row LCD with I2C backpack for easy wiring (only 4 wires).",
  image: "/components/lcd.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=16x2+lcd+i2c",
      price: "₹149",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=16x2+lcd+i2c",
      price: "₹139",
      icon: "🛍️",
    },
  ],
  specs: {
    Display: "16x2 characters",
    "Backlight Color": "Blue/White",
    Interface: "I2C (PCF8574)",
    "Operating Voltage": "5V",
    "I2C Address": "0x27 or 0x3F",
  },
};

const relayModule: IoTComponent = {
  id: "relay-module",
  name: "5V Relay Module (Single Channel)",
  type: "actuator",
  description:
    "Single channel relay module for controlling high-voltage devices (up to 250V AC / 30V DC).",
  image: "/components/relay.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=5v+relay+module+arduino",
      price: "₹49",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=relay+module+arduino",
      price: "₹45",
      icon: "🛍️",
    },
  ],
  specs: {
    "Trigger Voltage": "5V",
    "Max Load": "250V AC / 10A, 30V DC / 10A",
    "Trigger Current": "15-20mA",
    Type: "Normally Open / Normally Closed",
  },
};

const soilMoistureSensor: IoTComponent = {
  id: "soil-moisture",
  name: "Soil Moisture Sensor Module",
  type: "sensor",
  description:
    "Capacitive soil moisture sensor. Analog output proportional to soil moisture.",
  image: "/components/soil-moisture.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=soil+moisture+sensor+arduino",
      price: "₹59",
      icon: "🛒",
    },
  ],
  specs: {
    "Operating Voltage": "3.3V-5V",
    "Output Type": "Analog + Digital",
    "Sensitivity Adjust": "Potentiometer",
    "PCB Size": "30mm x 16mm",
  },
};

const waterPump: IoTComponent = {
  id: "water-pump",
  name: "Mini Submersible Water Pump",
  type: "actuator",
  description: "Small DC water pump for irrigation projects. 3-6V operation.",
  image: "/components/water-pump.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=mini+water+pump+arduino",
      price: "₹89",
      icon: "🛒",
    },
  ],
  specs: {
    "Operating Voltage": "3V-6V",
    "Flow Rate": "120L/H",
    "Max Lift": "40-110cm",
    Type: "Submersible",
  },
};

const irSensor: IoTComponent = {
  id: "ir-sensor",
  name: "IR Sensor Module (Line Follower)",
  type: "sensor",
  description:
    "Infrared sensor for line detection. Digital output goes HIGH when black line detected.",
  image: "/components/ir-sensor.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=IR+sensor+module+arduino",
      price: "₹45",
      icon: "🛒",
    },
  ],
  specs: {
    "Operating Voltage": "3.3V-5V",
    "Detection Range": "2-30cm",
    "Output Type": "Digital",
    LED: "IR Transmitter + Receiver",
  },
};

const motorDriver: IoTComponent = {
  id: "motor-driver-l298n",
  name: "L298N Motor Driver Module",
  type: "actuator",
  description:
    "Dual H-Bridge motor driver for controlling 2 DC motors or 1 stepper motor.",
  image: "/components/motor-driver.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=L298N+motor+driver",
      price: "₹149",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=l298n",
      price: "₹129",
      icon: "🛍️",
    },
  ],
  specs: {
    "Driver Chip": "L298N",
    "Logic Voltage": "5V",
    "Motor Voltage": "5V-35V",
    "Max Current": "2A per channel",
    Channels: "2 (Dual H-Bridge)",
  },
};

const dcMotor: IoTComponent = {
  id: "dc-motor",
  name: "DC Gear Motor (3-6V)",
  type: "actuator",
  description:
    "Small DC motor with plastic gearbox. Ideal for robot chassis projects.",
  image: "/components/dc-motor.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=dc+gear+motor+robot",
      price: "₹39",
      icon: "🛒",
    },
  ],
  specs: {
    "Operating Voltage": "3V-6V",
    "No Load Speed": "100-200 RPM",
    "Gear Ratio": "1:48",
    "Shaft Diameter": "5mm",
  },
};

const ldrSensor: IoTComponent = {
  id: "ldr-sensor",
  name: "LDR Light Sensor Module",
  type: "sensor",
  description:
    "Light Dependent Resistor module. Resistance decreases with increasing light.",
  image: "/components/ldr.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=LDR+sensor+module+arduino",
      price: "₹39",
      icon: "🛒",
    },
  ],
  specs: {
    "Operating Voltage": "3.3V-5V",
    Output: "Analog + Digital",
    "Sensitivity Adjust": "Potentiometer",
    "Light Resistance": "~1KΩ",
    "Dark Resistance": "~10MΩ",
  },
};

const usbCable: IoTComponent = {
  id: "usb-cable",
  name: "USB Type-B Cable",
  type: "passive",
  description: "USB A to USB B cable for connecting Arduino Uno to computer.",
  image: "/components/usb-cable.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=usb+type+b+cable+arduino",
      price: "₹69",
      icon: "🛒",
    },
  ],
  specs: {
    "Connector A": "USB Type-A",
    "Connector B": "USB Type-B",
    Length: "1.5m",
    "Data Transfer": "USB 2.0",
  },
};

const esp8266: IoTComponent = {
  id: "esp8266",
  name: "ESP8266 NodeMCU WiFi Module",
  type: "microcontroller",
  description:
    "WiFi-enabled microcontroller. Program with Arduino IDE. Built-in WiFi for IoT cloud projects.",
  image: "/components/esp8266.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=esp8266+nodemcu",
      price: "₹249",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=esp8266+nodemcu",
      price: "₹229",
      icon: "🛍️",
    },
  ],
  specs: {
    "Processor": "ESP8266 (Tensilica L106)",
    "Operating Voltage": "3.3V",
    WiFi: "802.11 b/g/n",
    "Flash Memory": "4MB",
    "GPIO Pins": "17",
    "ADC": "1 (10-bit)",
  },
};

const buzzer: IoTComponent = {
  id: "buzzer",
  name: "Piezo Buzzer Module",
  type: "actuator",
  description: "Active piezo buzzer. Produces sound when voltage is applied.",
  image: "/components/buzzer.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=piezo+buzzer+arduino",
      price: "₹29",
      icon: "🛒",
    },
  ],
  specs: {
    "Operating Voltage": "3.3V-5V",
    Type: "Active (built-in oscillator)",
    "Sound Output": "~85dB",
    "Frequency": "2300Hz",
  },
};

const servoMotor: IoTComponent = {
  id: "servo-motor",
  name: "SG90 Micro Servo Motor",
  type: "actuator",
  description: "Small servo motor with 180° rotation. Great for robotics.",
  image: "/components/servo.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=SG90+servo+motor",
      price: "₹89",
      icon: "🛒",
    },
  ],
  specs: {
    "Operating Voltage": "4.8V-6V",
    "Rotation Range": "0-180°",
    "Torque": "1.8 kg·cm",
    "Speed": "0.1s/60°",
    Weight: "9g",
  },
};

const ultrasonicSensor: IoTComponent = {
  id: "ultrasonic-hcsr04",
  name: "HC-SR04 Ultrasonic Distance Sensor",
  type: "sensor",
  description: "Measures distance using ultrasonic sound waves. Range 2cm-400cm.",
  image: "/components/ultrasonic.svg",
  purchaseLinks: [
    {
      platform: "Amazon",
      url: "https://www.amazon.in/s?k=HC-SR04+ultrasonic",
      price: "₹49",
      icon: "🛒",
    },
    {
      platform: "Flipkart",
      url: "https://www.flipkart.com/search?q=hc-sr04",
      price: "₹45",
      icon: "🛍️",
    },
  ],
  specs: {
    "Operating Voltage": "5V",
    "Measuring Range": "2cm–400cm",
    "Measuring Angle": "15°",
    "Trigger Input": "10µs TTL pulse",
    "Resolution": "0.3cm",
  },
};

/* ─── Pre-seeded Projects ─── */

export const projects: IoTProject[] = [
  {
    id: "smart-motion-light",
    title: "Smart Motion-Activated Light",
    description:
      "Automatically turns on an LED when a person is detected nearby using a PIR sensor. Perfect for hallways and stairways.",
    longDescription:
      "Build an intelligent lighting system that senses human presence using a Passive Infrared (PIR) sensor and automatically controls an LED. The PIR sensor detects the infrared radiation emitted by a warm body, and the Arduino processes this signal to turn the light on for a configurable duration. This project teaches you about digital I/O, sensor integration, and real-world automation.",
    difficulty: "Beginner",
    duration: "30 minutes",
    category: "Smart Home",
    tags: ["Arduino", "PIR", "LED", "Automation", "Beginner"],
    image: "/projects/motion-light.svg",
    components: [
      arduinoUno,
      pirSensor,
      ledModule,
      resistor220,
      breadboard,
      jumperWires,
      usbCable,
    ],
    simulatorNodes: [
      {
        id: "arduino-1",
        componentId: "arduino-uno",
        label: "Arduino Uno",
        type: "microcontroller",
        x: 300,
        y: 200,
        pins: [
          { id: "d2", label: "D2", type: "input" },
          { id: "d13", label: "D13", type: "output" },
          { id: "5v", label: "5V", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { powered: true, running: true },
      },
      {
        id: "pir-1",
        componentId: "pir-sensor",
        label: "PIR Sensor",
        type: "sensor",
        x: 80,
        y: 120,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "out", label: "OUT", type: "output" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { detected: false, value: 0 },
      },
      {
        id: "led-1",
        componentId: "led-module",
        label: "White LED",
        type: "actuator",
        x: 550,
        y: 120,
        pins: [
          { id: "anode", label: "Anode (+)", type: "input" },
          { id: "cathode", label: "Cathode (−)", type: "power" },
        ],
        state: { on: false, brightness: 0, color: "#FFD700" },
      },
      {
        id: "resistor-1",
        componentId: "resistor-220",
        label: "220Ω Resistor",
        type: "passive",
        x: 480,
        y: 200,
        pins: [
          { id: "pin1", label: "Pin 1", type: "input" },
          { id: "pin2", label: "Pin 2", type: "output" },
        ],
        state: {},
      },
    ],
    simulatorWires: [
      {
        id: "w1",
        from: { nodeId: "pir-1", pinId: "out" },
        to: { nodeId: "arduino-1", pinId: "d2" },
        active: false,
        color: "#22c55e",
      },
      {
        id: "w2",
        from: { nodeId: "arduino-1", pinId: "d13" },
        to: { nodeId: "resistor-1", pinId: "pin1" },
        active: false,
        color: "#3b82f6",
      },
      {
        id: "w3",
        from: { nodeId: "resistor-1", pinId: "pin2" },
        to: { nodeId: "led-1", pinId: "anode" },
        active: false,
        color: "#3b82f6",
      },
      {
        id: "w4",
        from: { nodeId: "arduino-1", pinId: "5v" },
        to: { nodeId: "pir-1", pinId: "vcc" },
        active: true,
        color: "#ef4444",
      },
      {
        id: "w5",
        from: { nodeId: "pir-1", pinId: "gnd" },
        to: { nodeId: "arduino-1", pinId: "gnd" },
        active: true,
        color: "#000000",
      },
    ],
    steps: [
      {
        step: 1,
        title: "Gather Components",
        description: "Collect all required components from the list above.",
        videoKeywords: "arduino motion sensor light components unboxing",
        duration: "2 min",
        details: [
          "Unbox and verify each component",
          "Check Arduino Uno powers on via USB",
          "Test LED by touching to 3V coin cell (with resistor)",
        ],
      },
      {
        step: 2,
        title: "Set Up the Breadboard",
        description:
          "Place the Arduino and breadboard on a flat surface. Insert the LED and 220Ω resistor.",
        videoKeywords: "breadboard setup arduino LED resistor wiring tutorial",
        duration: "5 min",
        details: [
          "Place LED with anode (longer leg) in row 15",
          "Place 220Ω resistor between row 15 and the Arduino D13 wire",
          "Connect LED cathode to GND rail",
        ],
      },
      {
        step: 3,
        title: "Wire the PIR Sensor",
        description:
          "Connect VCC to 5V, GND to GND, and OUT to Arduino digital pin 2.",
        videoKeywords: "PIR sensor HC-SR501 Arduino wiring connection",
        duration: "5 min",
        details: [
          "PIR VCC → Arduino 5V",
          "PIR GND → Arduino GND",
          "PIR OUT → Arduino D2",
          "Adjust sensitivity potentiometer on PIR (optional)",
        ],
      },
      {
        step: 4,
        title: "Upload the Code",
        description: "Open Arduino IDE, paste the code, and upload to the board.",
        videoKeywords: "Arduino IDE upload code PIR motion sensor LED",
        duration: "10 min",
        details: [
          "Install Arduino IDE if not already installed",
          "Select board: Arduino Uno, port: COMx",
          "Paste the code and click Upload",
          "Open Serial Monitor to see detection logs",
        ],
      },
      {
        step: 5,
        title: "Test & Calibrate",
        description:
          "Wave your hand near the PIR sensor. The LED should light up and turn off after a delay.",
        videoKeywords: "PIR sensor test Arduino LED motion detection working",
        duration: "5 min",
        details: [
          "Wait 30-60 seconds for PIR calibration",
          "Walk in front of the sensor – LED should glow",
          "Adjust delay time in code if needed",
          "Adjust detection range on PIR potentiometer",
        ],
      },
    ],
    howItWorks:
      "The PIR (Passive Infrared) sensor detects infrared radiation from warm bodies. When a person enters the detection zone, the sensor outputs a HIGH signal to Arduino pin D2. The Arduino reads this signal and sets pin D13 HIGH, turning on the LED through a 220Ω current-limiting resistor. After a programmable delay (default 10 seconds), if no further motion is detected, the LED turns off. The system continuously polls the PIR sensor in a loop.",
    circuitDescription:
      "PIR OUT → D2 | D13 → 220Ω → LED Anode | LED Cathode → GND | PIR VCC → 5V | PIR GND → GND",
    codeSnippet: `// Smart Motion-Activated Light
const int pirPin = 2;    // PIR sensor output
const int ledPin = 13;   // LED output
int pirState = LOW;
int val = 0;
unsigned long lastMotion = 0;
const long lightDuration = 10000; // 10 seconds

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(pirPin, INPUT);
  Serial.begin(9600);
  Serial.println("PIR Sensor Calibrating...");
  delay(30000); // 30s calibration
  Serial.println("Ready!");
}

void loop() {
  val = digitalRead(pirPin);
  if (val == HIGH) {
    digitalWrite(ledPin, HIGH);
    lastMotion = millis();
    if (pirState == LOW) {
      Serial.println("Motion detected! Light ON");
      pirState = HIGH;
    }
  } else {
    if (millis() - lastMotion > lightDuration) {
      digitalWrite(ledPin, LOW);
      if (pirState == HIGH) {
        Serial.println("No motion. Light OFF");
        pirState = LOW;
      }
    }
  }
}`,
    totalCost: "₹780 approx.",
    featured: true,
  },
  {
    id: "weather-station",
    title: "IoT Weather Station",
    description:
      "Monitor temperature and humidity in real-time on an LCD display using DHT11 sensor.",
    longDescription:
      "Create a desktop weather station that continuously reads temperature and humidity from a DHT11 sensor and displays the values on a 16x2 LCD screen via I2C. This project introduces you to sensor libraries, I2C communication, and real-time data display. Extend it with WiFi (ESP8266) to log data to the cloud.",
    difficulty: "Beginner",
    duration: "45 minutes",
    category: "Environment",
    tags: ["Arduino", "DHT11", "LCD", "Weather", "I2C"],
    image: "/projects/weather-station.svg",
    components: [
      arduinoUno,
      dht11,
      lcd16x2,
      breadboard,
      jumperWires,
      usbCable,
    ],
    simulatorNodes: [
      {
        id: "arduino-1",
        componentId: "arduino-uno",
        label: "Arduino Uno",
        type: "microcontroller",
        x: 300,
        y: 220,
        pins: [
          { id: "d4", label: "D4", type: "input" },
          { id: "a4", label: "A4 (SDA)", type: "output" },
          { id: "a5", label: "A5 (SCL)", type: "output" },
          { id: "5v", label: "5V", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { powered: true, running: true },
      },
      {
        id: "dht11-1",
        componentId: "dht11",
        label: "DHT11 Sensor",
        type: "sensor",
        x: 80,
        y: 140,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "data", label: "DATA", type: "output" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { temperature: 25, humidity: 60 },
      },
      {
        id: "lcd-1",
        componentId: "lcd-16x2",
        label: "16x2 LCD (I2C)",
        type: "display",
        x: 530,
        y: 140,
        pins: [
          { id: "sda", label: "SDA", type: "input" },
          { id: "scl", label: "SCL", type: "input" },
          { id: "vcc", label: "VCC", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: {
          line1: "Temp: 25.0°C",
          line2: "Humidity: 60%",
          backlight: true,
        },
      },
    ],
    simulatorWires: [
      {
        id: "w1",
        from: { nodeId: "dht11-1", pinId: "data" },
        to: { nodeId: "arduino-1", pinId: "d4" },
        active: true,
        color: "#22c55e",
      },
      {
        id: "w2",
        from: { nodeId: "arduino-1", pinId: "a4" },
        to: { nodeId: "lcd-1", pinId: "sda" },
        active: true,
        color: "#3b82f6",
      },
      {
        id: "w3",
        from: { nodeId: "arduino-1", pinId: "a5" },
        to: { nodeId: "lcd-1", pinId: "scl" },
        active: true,
        color: "#8b5cf6",
      },
      {
        id: "w4",
        from: { nodeId: "arduino-1", pinId: "5v" },
        to: { nodeId: "dht11-1", pinId: "vcc" },
        active: true,
        color: "#ef4444",
      },
      {
        id: "w5",
        from: { nodeId: "arduino-1", pinId: "5v" },
        to: { nodeId: "lcd-1", pinId: "vcc" },
        active: true,
        color: "#ef4444",
      },
    ],
    steps: [
      {
        step: 1,
        title: "Gather Components",
        description: "Collect DHT11 sensor, I2C LCD, Arduino, and wires.",
        videoKeywords: "DHT11 LCD I2C Arduino weather station components",
        duration: "2 min",
        details: [
          "Verify DHT11 has 3 or 4 pins",
          "Check I2C address on LCD backpack (usually 0x27)",
        ],
      },
      {
        step: 2,
        title: "Wire the DHT11 Sensor",
        description:
          "Connect DHT11: VCC→5V, DATA→D4, GND→GND. Add 10K pull-up resistor on DATA if needed.",
        videoKeywords: "DHT11 Arduino wiring connection tutorial",
        duration: "5 min",
        details: [
          "VCC → Arduino 5V",
          "DATA → Arduino D4",
          "GND → Arduino GND",
        ],
      },
      {
        step: 3,
        title: "Wire the I2C LCD",
        description:
          "Connect LCD: SDA→A4, SCL→A5, VCC→5V, GND→GND.",
        videoKeywords: "I2C LCD 16x2 Arduino wiring SDA SCL",
        duration: "5 min",
        details: [
          "SDA → Arduino A4",
          "SCL → Arduino A5",
          "VCC → Arduino 5V",
          "GND → Arduino GND",
        ],
      },
      {
        step: 4,
        title: "Install Libraries & Upload Code",
        description:
          "Install DHT and LiquidCrystal_I2C libraries in Arduino IDE, then upload.",
        videoKeywords: "Arduino IDE DHT library LiquidCrystal I2C install upload",
        duration: "10 min",
        details: [
          "Sketch → Include Library → Manage Libraries",
          'Search and install "DHT sensor library" by Adafruit',
          'Search and install "LiquidCrystal I2C" by Frank de Brabander',
          "Upload the weather station code",
        ],
      },
      {
        step: 5,
        title: "Test & Read Data",
        description:
          "The LCD should display live temperature and humidity readings.",
        videoKeywords: "Arduino DHT11 LCD weather station test working demo",
        duration: "5 min",
        details: [
          "LCD shows Temp and Humidity on two lines",
          "Breathe near the sensor to see humidity rise",
          "Values update every 2 seconds",
        ],
      },
    ],
    howItWorks:
      "The DHT11 sensor uses a calibrated digital signal to measure ambient temperature (0-50°C) and relative humidity (20-90%). The Arduino reads data from the DHT11 using a single-wire protocol on pin D4. It then formats the readings and sends them over I2C (SDA/SCL) to the 16x2 LCD display. The display refreshes every 2 seconds with the latest values.",
    circuitDescription:
      "DHT11 DATA → D4 | LCD SDA → A4 | LCD SCL → A5 | All VCC → 5V | All GND → GND",
    codeSnippet: `// IoT Weather Station
#include <DHT.h>
#include <LiquidCrystal_I2C.h>

#define DHTPIN 4
#define DHTTYPE DHT11

DHT dht(DHTPIN, DHTTYPE);
LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
  lcd.init();
  lcd.backlight();
  dht.begin();
  lcd.setCursor(0, 0);
  lcd.print("Weather Station");
  lcd.setCursor(0, 1);
  lcd.print("Initializing...");
  delay(2000);
}

void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  if (isnan(h) || isnan(t)) {
    lcd.clear();
    lcd.print("Sensor Error!");
    return;
  }
  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(t, 1);
  lcd.print((char)223);
  lcd.print("C   ");
  lcd.setCursor(0, 1);
  lcd.print("Humidity: ");
  lcd.print(h, 0);
  lcd.print("%  ");
  delay(2000);
}`,
    totalCost: "₹700 approx.",
    featured: true,
  },
  {
    id: "plant-watering-system",
    title: "Automatic Plant Watering System",
    description:
      "Monitors soil moisture and automatically waters your plants when the soil is dry.",
    longDescription:
      "Build a smart irrigation system that uses a soil moisture sensor to detect when your plant needs water. When the soil moisture drops below a threshold, the Arduino activates a relay to turn on a small water pump. An LED indicator shows the watering status. Perfect for keeping your plants alive during vacations!",
    difficulty: "Intermediate",
    duration: "1 hour",
    category: "Smart Garden",
    tags: ["Arduino", "Soil Sensor", "Relay", "Pump", "Automation"],
    image: "/projects/plant-watering.svg",
    components: [
      arduinoUno,
      soilMoistureSensor,
      relayModule,
      waterPump,
      ledModule,
      breadboard,
      jumperWires,
      usbCable,
    ],
    simulatorNodes: [
      {
        id: "arduino-1",
        componentId: "arduino-uno",
        label: "Arduino Uno",
        type: "microcontroller",
        x: 300,
        y: 220,
        pins: [
          { id: "a0", label: "A0", type: "input" },
          { id: "d7", label: "D7", type: "output" },
          { id: "d13", label: "D13", type: "output" },
          { id: "5v", label: "5V", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { powered: true, running: true },
      },
      {
        id: "soil-1",
        componentId: "soil-moisture",
        label: "Soil Moisture Sensor",
        type: "sensor",
        x: 60,
        y: 120,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "ao", label: "A0", type: "output" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { moisture: 70, threshold: 40, isDry: false },
      },
      {
        id: "relay-1",
        componentId: "relay-module",
        label: "Relay Module",
        type: "actuator",
        x: 530,
        y: 120,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "in", label: "IN", type: "input" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { on: false },
      },
      {
        id: "pump-1",
        componentId: "water-pump",
        label: "Water Pump",
        type: "actuator",
        x: 530,
        y: 300,
        pins: [
          { id: "pos", label: "+", type: "power" },
          { id: "neg", label: "−", type: "power" },
        ],
        state: { running: false },
      },
      {
        id: "led-1",
        componentId: "led-module",
        label: "Status LED",
        type: "actuator",
        x: 120,
        y: 320,
        pins: [
          { id: "anode", label: "Anode", type: "input" },
          { id: "cathode", label: "Cathode", type: "power" },
        ],
        state: { on: false, color: "#22c55e" },
      },
    ],
    simulatorWires: [
      {
        id: "w1",
        from: { nodeId: "soil-1", pinId: "ao" },
        to: { nodeId: "arduino-1", pinId: "a0" },
        active: true,
        color: "#22c55e",
      },
      {
        id: "w2",
        from: { nodeId: "arduino-1", pinId: "d7" },
        to: { nodeId: "relay-1", pinId: "in" },
        active: false,
        color: "#f59e0b",
      },
      {
        id: "w3",
        from: { nodeId: "arduino-1", pinId: "d13" },
        to: { nodeId: "led-1", pinId: "anode" },
        active: false,
        color: "#3b82f6",
      },
    ],
    steps: [
      {
        step: 1,
        title: "Gather Components",
        description: "Collect soil sensor, relay, pump, LED, and Arduino.",
        videoKeywords: "automatic plant watering system Arduino components",
        duration: "2 min",
        details: ["Test pump with direct battery connection", "Verify relay clicks when triggered"],
      },
      {
        step: 2,
        title: "Wire Soil Moisture Sensor",
        description: "Connect sensor: VCC→5V, GND→GND, A0→Arduino A0.",
        videoKeywords: "soil moisture sensor Arduino wiring analog",
        duration: "5 min",
        details: ["Insert sensor probe into soil or glass of water for testing"],
      },
      {
        step: 3,
        title: "Wire Relay & Pump",
        description: "Connect relay IN→D7. Wire pump through relay NO contacts.",
        videoKeywords: "relay module water pump Arduino wiring tutorial",
        duration: "10 min",
        details: [
          "Relay IN → Arduino D7",
          "Relay VCC → Arduino 5V",
          "Pump + → Relay NO (Normally Open)",
          "Pump − → Battery GND",
          "Battery + → Relay COM (Common)",
        ],
      },
      {
        step: 4,
        title: "Upload Code & Calibrate",
        description: "Upload code. Calibrate moisture threshold using serial monitor.",
        videoKeywords: "Arduino soil moisture sensor calibration code upload",
        duration: "15 min",
        details: [
          "Read analog values: dry soil ~800+, wet soil ~300-",
          "Set threshold in code (default: 500)",
          "Upload and monitor Serial output",
        ],
      },
      {
        step: 5,
        title: "Deploy & Test",
        description: "Place sensor in plant pot, position pump tube, and test cycle.",
        videoKeywords: "automatic plant watering system test demo working",
        duration: "10 min",
        details: [
          "Insert sensor probes 2-3cm into soil",
          "Place pump in water container",
          "Route tube to plant pot",
          "Let soil dry naturally or test with dry soil",
        ],
      },
    ],
    howItWorks:
      "The soil moisture sensor outputs an analog voltage proportional to the moisture level. Dry soil → high reading (700-1023), wet soil → low reading (0-300). The Arduino reads this value on pin A0. When the reading exceeds the dry threshold (500), the Arduino activates the relay on pin D7, which completes the pump circuit. The pump runs until the soil is sufficiently moist, then shuts off. A status LED on D13 indicates watering activity.",
    circuitDescription:
      "Soil A0 → Arduino A0 | Arduino D7 → Relay IN | Arduino D13 → LED | Pump through Relay NO/COM",
    codeSnippet: `// Automatic Plant Watering System
const int soilPin = A0;
const int relayPin = 7;
const int ledPin = 13;
const int dryThreshold = 500;

void setup() {
  pinMode(relayPin, OUTPUT);
  pinMode(ledPin, OUTPUT);
  digitalWrite(relayPin, HIGH); // Relay off (active LOW)
  Serial.begin(9600);
  Serial.println("Plant Watering System Ready");
}

void loop() {
  int moisture = analogRead(soilPin);
  Serial.print("Moisture: ");
  Serial.println(moisture);

  if (moisture > dryThreshold) {
    // Soil is dry – water the plant
    Serial.println("Soil DRY → Pump ON");
    digitalWrite(relayPin, LOW);  // Relay ON
    digitalWrite(ledPin, HIGH);
    delay(3000); // Pump for 3 seconds
    digitalWrite(relayPin, HIGH); // Relay OFF
    digitalWrite(ledPin, LOW);
    delay(30000); // Wait 30s before rechecking
  } else {
    Serial.println("Soil moist ✓");
    digitalWrite(relayPin, HIGH);
    digitalWrite(ledPin, LOW);
    delay(5000); // Check every 5 seconds
  }
}`,
    totalCost: "₹850 approx.",
    featured: true,
  },
  {
    id: "smart-street-light",
    title: "Smart Street Light System",
    description:
      "Streetlight that auto-dims based on ambient light using LDR sensor and responds to motion with PIR.",
    longDescription:
      "Build an intelligent street lighting system that combines an LDR (Light Dependent Resistor) for ambient light detection and a PIR sensor for motion detection. During daytime, lights stay off. At dusk, lights turn on at low brightness. When someone approaches (motion detected), lights ramp up to full brightness. This dual-sensor approach saves energy while maintaining safety.",
    difficulty: "Intermediate",
    duration: "1 hour",
    category: "Smart City",
    tags: ["Arduino", "LDR", "PIR", "Smart City", "Energy Saving"],
    image: "/projects/street-light.svg",
    components: [
      arduinoUno,
      ldrSensor,
      pirSensor,
      ledModule,
      resistor220,
      breadboard,
      jumperWires,
      usbCable,
    ],
    simulatorNodes: [
      {
        id: "arduino-1",
        componentId: "arduino-uno",
        label: "Arduino Uno",
        type: "microcontroller",
        x: 300,
        y: 220,
        pins: [
          { id: "a0", label: "A0", type: "input" },
          { id: "d2", label: "D2", type: "input" },
          { id: "d9", label: "D9 (PWM)", type: "output" },
          { id: "5v", label: "5V", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { powered: true, running: true },
      },
      {
        id: "ldr-1",
        componentId: "ldr-sensor",
        label: "LDR Sensor",
        type: "sensor",
        x: 60,
        y: 100,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "ao", label: "A0", type: "output" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { lightLevel: 800, isDark: true },
      },
      {
        id: "pir-1",
        componentId: "pir-sensor",
        label: "PIR Sensor",
        type: "sensor",
        x: 60,
        y: 300,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "out", label: "OUT", type: "output" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { detected: false },
      },
      {
        id: "led-1",
        componentId: "led-module",
        label: "Street LED",
        type: "actuator",
        x: 560,
        y: 160,
        pins: [
          { id: "anode", label: "Anode", type: "input" },
          { id: "cathode", label: "Cathode", type: "power" },
        ],
        state: { on: false, brightness: 0, color: "#FBBF24" },
      },
    ],
    simulatorWires: [
      {
        id: "w1",
        from: { nodeId: "ldr-1", pinId: "ao" },
        to: { nodeId: "arduino-1", pinId: "a0" },
        active: true,
        color: "#f59e0b",
      },
      {
        id: "w2",
        from: { nodeId: "pir-1", pinId: "out" },
        to: { nodeId: "arduino-1", pinId: "d2" },
        active: false,
        color: "#22c55e",
      },
      {
        id: "w3",
        from: { nodeId: "arduino-1", pinId: "d9" },
        to: { nodeId: "led-1", pinId: "anode" },
        active: false,
        color: "#3b82f6",
      },
    ],
    steps: [
      {
        step: 1,
        title: "Gather Components",
        description: "Collect LDR module, PIR sensor, LED, resistor, Arduino.",
        videoKeywords: "smart street light Arduino LDR PIR components",
        duration: "2 min",
        details: [],
      },
      {
        step: 2,
        title: "Wire LDR Sensor",
        description: "Connect LDR module: VCC→5V, A0→Arduino A0, GND→GND.",
        videoKeywords: "LDR sensor Arduino analog wiring tutorial",
        duration: "5 min",
        details: ["LDR module A0 → Arduino A0", "Verify readings with Serial Monitor"],
      },
      {
        step: 3,
        title: "Wire PIR Sensor",
        description: "Connect PIR: VCC→5V, OUT→D2, GND→GND.",
        videoKeywords: "PIR sensor Arduino digital pin wiring",
        duration: "5 min",
        details: ["Same as motion light project", "Use D2 for interrupt capability"],
      },
      {
        step: 4,
        title: "Wire LED with PWM",
        description: "Connect LED through 220Ω resistor to PWM pin D9.",
        videoKeywords: "Arduino PWM LED brightness control analogWrite",
        duration: "5 min",
        details: ["Use pin D9 (PWM capable) for brightness control", "analogWrite(9, 0-255) controls brightness"],
      },
      {
        step: 5,
        title: "Upload & Test",
        description: "Upload code. Cover LDR to simulate night. Wave hand for motion.",
        videoKeywords: "smart street light Arduino demo test LDR PIR working",
        duration: "10 min",
        details: [
          "Cover LDR → LED turns on at dim",
          "Wave hand → LED goes to full brightness",
          "Uncover LDR → LED turns off (daytime)",
        ],
      },
    ],
    howItWorks:
      "The LDR sensor reads ambient light level on analog pin A0. When light drops below the darkness threshold (e.g., value > 600), the system enters 'night mode' and turns on the LED at low brightness (PWM ~60). The PIR sensor on D2 detects motion. When motion is detected during night mode, the LED brightness ramps up to maximum (PWM 255). After motion ceases for 15 seconds, brightness returns to the dim level. During daytime (LDR value < 600), the LED stays off regardless of motion.",
    circuitDescription:
      "LDR A0 → Arduino A0 | PIR OUT → D2 | D9 (PWM) → 220Ω → LED | All VCC → 5V | All GND → GND",
    codeSnippet: `// Smart Street Light System
const int ldrPin = A0;
const int pirPin = 2;
const int ledPin = 9; // PWM pin
const int darkThreshold = 600;
const int dimBrightness = 60;
const int fullBrightness = 255;
unsigned long lastMotion = 0;
const long motionTimeout = 15000;

void setup() {
  pinMode(pirPin, INPUT);
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(ldrPin);
  int motion = digitalRead(pirPin);
  
  if (light > darkThreshold) {
    // Night time
    if (motion == HIGH) {
      analogWrite(ledPin, fullBrightness);
      lastMotion = millis();
      Serial.println("Night + Motion → FULL");
    } else if (millis() - lastMotion < motionTimeout) {
      analogWrite(ledPin, fullBrightness);
    } else {
      analogWrite(ledPin, dimBrightness);
      Serial.println("Night + No motion → DIM");
    }
  } else {
    // Daytime
    analogWrite(ledPin, 0);
  }
  delay(100);
}`,
    totalCost: "₹700 approx.",
    featured: false,
  },
  {
    id: "intruder-alarm",
    title: "IoT Intruder Alarm System",
    description:
      "Ultrasonic distance-based intruder alarm with buzzer alert and optional WiFi notification.",
    longDescription:
      "Build a security system using an HC-SR04 ultrasonic sensor to detect when someone enters a defined zone. When an object is detected within the trigger distance, a buzzer sounds an alarm, an LED flashes red, and (with ESP8266) a notification can be sent to your phone. Great for room security, cupboard protection, or pet monitoring.",
    difficulty: "Intermediate",
    duration: "1 hour",
    category: "Security",
    tags: ["Arduino", "Ultrasonic", "Buzzer", "Alarm", "Security"],
    image: "/projects/intruder-alarm.svg",
    components: [
      arduinoUno,
      ultrasonicSensor,
      buzzer,
      ledModule,
      resistor220,
      breadboard,
      jumperWires,
      usbCable,
    ],
    simulatorNodes: [
      {
        id: "arduino-1",
        componentId: "arduino-uno",
        label: "Arduino Uno",
        type: "microcontroller",
        x: 300,
        y: 220,
        pins: [
          { id: "d9", label: "D9 (Trig)", type: "output" },
          { id: "d10", label: "D10 (Echo)", type: "input" },
          { id: "d8", label: "D8 (Buzzer)", type: "output" },
          { id: "d13", label: "D13 (LED)", type: "output" },
          { id: "5v", label: "5V", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { powered: true, running: true },
      },
      {
        id: "ultrasonic-1",
        componentId: "ultrasonic-hcsr04",
        label: "HC-SR04 Ultrasonic",
        type: "sensor",
        x: 60,
        y: 150,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "trig", label: "Trig", type: "input" },
          { id: "echo", label: "Echo", type: "output" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { distance: 150, triggerDist: 50, intruderDetected: false },
      },
      {
        id: "buzzer-1",
        componentId: "buzzer",
        label: "Piezo Buzzer",
        type: "actuator",
        x: 540,
        y: 100,
        pins: [
          { id: "pos", label: "+", type: "input" },
          { id: "neg", label: "−", type: "power" },
        ],
        state: { sounding: false },
      },
      {
        id: "led-1",
        componentId: "led-module",
        label: "Alert LED (Red)",
        type: "actuator",
        x: 540,
        y: 280,
        pins: [
          { id: "anode", label: "Anode", type: "input" },
          { id: "cathode", label: "Cathode", type: "power" },
        ],
        state: { on: false, color: "#ef4444" },
      },
    ],
    simulatorWires: [
      {
        id: "w1",
        from: { nodeId: "arduino-1", pinId: "d9" },
        to: { nodeId: "ultrasonic-1", pinId: "trig" },
        active: true,
        color: "#f59e0b",
      },
      {
        id: "w2",
        from: { nodeId: "ultrasonic-1", pinId: "echo" },
        to: { nodeId: "arduino-1", pinId: "d10" },
        active: true,
        color: "#22c55e",
      },
      {
        id: "w3",
        from: { nodeId: "arduino-1", pinId: "d8" },
        to: { nodeId: "buzzer-1", pinId: "pos" },
        active: false,
        color: "#ef4444",
      },
      {
        id: "w4",
        from: { nodeId: "arduino-1", pinId: "d13" },
        to: { nodeId: "led-1", pinId: "anode" },
        active: false,
        color: "#ef4444",
      },
    ],
    steps: [
      {
        step: 1,
        title: "Gather Components",
        description: "Collect HC-SR04, buzzer, LED, resistor, and Arduino.",
        videoKeywords: "Arduino ultrasonic alarm system components",
        duration: "2 min",
        details: [],
      },
      {
        step: 2,
        title: "Wire Ultrasonic Sensor",
        description: "Connect HC-SR04: Trig→D9, Echo→D10, VCC→5V, GND→GND.",
        videoKeywords: "HC-SR04 Arduino wiring Trig Echo tutorial",
        duration: "5 min",
        details: [
          "Trig → D9", "Echo → D10", "VCC → 5V", "GND → GND",
        ],
      },
      {
        step: 3,
        title: "Wire Buzzer & LED",
        description: "Buzzer + → D8, Buzzer − → GND. LED through resistor to D13.",
        videoKeywords: "Arduino buzzer LED alarm wiring",
        duration: "5 min",
        details: [
          "Buzzer positive → D8",
          "LED Anode → 220Ω → D13",
          "Both GNDs → Arduino GND",
        ],
      },
      {
        step: 4,
        title: "Upload Code & Set Distance",
        description: "Upload code and calibrate trigger distance threshold.",
        videoKeywords: "Arduino ultrasonic distance alarm code upload",
        duration: "10 min",
        details: [
          "Default trigger: 50cm",
          "Monitor distance readings in Serial Monitor",
          "Adjust threshold to your room layout",
        ],
      },
      {
        step: 5,
        title: "Deploy & Test",
        description: "Mount sensor facing doorway/entry point. Walk through to test.",
        videoKeywords: "Arduino intruder alarm test working demo",
        duration: "5 min",
        details: [
          "Position sensor at doorway height",
          "Walk through detection zone",
          "Buzzer and LED should activate",
        ],
      },
    ],
    howItWorks:
      "The HC-SR04 sends a 10µs ultrasonic pulse (Trig pin) and measures the echo return time (Echo pin). Distance = (echo time × speed of sound) / 2. The Arduino continuously measures distance. When an object is detected within the trigger distance (default 50cm), it activates the buzzer on D8 and flashes the red LED on D13. When the object moves away, the alarm stops after a short delay.",
    circuitDescription:
      "HC-SR04 Trig → D9 | Echo → D10 | Buzzer + → D8 | LED → 220Ω → D13 | VCC → 5V | GND → GND",
    codeSnippet: `// IoT Intruder Alarm System
const int trigPin = 9;
const int echoPin = 10;
const int buzzerPin = 8;
const int ledPin = 13;
const int triggerDistance = 50; // cm

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("Intruder Alarm Active");
}

long measureDistance() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long duration = pulseIn(echoPin, HIGH);
  return duration * 0.034 / 2;
}

void loop() {
  long distance = measureDistance();
  Serial.print("Distance: ");
  Serial.print(distance);
  Serial.println(" cm");

  if (distance > 0 && distance < triggerDistance) {
    Serial.println("⚠ INTRUDER DETECTED!");
    digitalWrite(buzzerPin, HIGH);
    digitalWrite(ledPin, HIGH);
    delay(200);
    digitalWrite(ledPin, LOW);
    delay(200);
  } else {
    digitalWrite(buzzerPin, LOW);
    digitalWrite(ledPin, LOW);
  }
  delay(100);
}`,
    totalCost: "₹650 approx.",
    featured: true,
  },
  {
    id: "smart-door-servo",
    title: "Smart Door Lock with Servo",
    description:
      "Unlock a door using ultrasonic proximity detection and a servo motor. Add a buzzer for feedback.",
    longDescription:
      "Build a proximity-based smart door lock using an ultrasonic sensor to detect an authorized distance pattern (e.g., hold hand at 10cm for 3 seconds) and a servo motor to actuate a physical lock. A buzzer provides audio feedback for lock/unlock events. This project demonstrates servo control, distance measurement, and pattern recognition.",
    difficulty: "Intermediate",
    duration: "1.5 hours",
    category: "Smart Home",
    tags: ["Arduino", "Servo", "Ultrasonic", "Door Lock", "Security"],
    image: "/projects/smart-door.svg",
    components: [
      arduinoUno,
      ultrasonicSensor,
      servoMotor,
      buzzer,
      ledModule,
      breadboard,
      jumperWires,
      usbCable,
    ],
    simulatorNodes: [
      {
        id: "arduino-1",
        componentId: "arduino-uno",
        label: "Arduino Uno",
        type: "microcontroller",
        x: 300,
        y: 220,
        pins: [
          { id: "d9", label: "D9 (Trig)", type: "output" },
          { id: "d10", label: "D10 (Echo)", type: "input" },
          { id: "d6", label: "D6 (Servo)", type: "output" },
          { id: "d8", label: "D8 (Buzzer)", type: "output" },
          { id: "5v", label: "5V", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { powered: true, running: true },
      },
      {
        id: "ultrasonic-1",
        componentId: "ultrasonic-hcsr04",
        label: "HC-SR04",
        type: "sensor",
        x: 60,
        y: 140,
        pins: [
          { id: "vcc", label: "VCC", type: "power" },
          { id: "trig", label: "Trig", type: "input" },
          { id: "echo", label: "Echo", type: "output" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { distance: 100, unlockDist: 10 },
      },
      {
        id: "servo-1",
        componentId: "servo-motor",
        label: "Servo Lock",
        type: "actuator",
        x: 560,
        y: 140,
        pins: [
          { id: "signal", label: "Signal", type: "input" },
          { id: "vcc", label: "VCC", type: "power" },
          { id: "gnd", label: "GND", type: "power" },
        ],
        state: { angle: 0, locked: true },
      },
      {
        id: "buzzer-1",
        componentId: "buzzer",
        label: "Buzzer",
        type: "actuator",
        x: 560,
        y: 300,
        pins: [
          { id: "pos", label: "+", type: "input" },
          { id: "neg", label: "−", type: "power" },
        ],
        state: { sounding: false },
      },
    ],
    simulatorWires: [
      {
        id: "w1",
        from: { nodeId: "arduino-1", pinId: "d9" },
        to: { nodeId: "ultrasonic-1", pinId: "trig" },
        active: true,
        color: "#f59e0b",
      },
      {
        id: "w2",
        from: { nodeId: "ultrasonic-1", pinId: "echo" },
        to: { nodeId: "arduino-1", pinId: "d10" },
        active: true,
        color: "#22c55e",
      },
      {
        id: "w3",
        from: { nodeId: "arduino-1", pinId: "d6" },
        to: { nodeId: "servo-1", pinId: "signal" },
        active: false,
        color: "#3b82f6",
      },
      {
        id: "w4",
        from: { nodeId: "arduino-1", pinId: "d8" },
        to: { nodeId: "buzzer-1", pinId: "pos" },
        active: false,
        color: "#ef4444",
      },
    ],
    steps: [
      {
        step: 1,
        title: "Gather Components",
        description: "Collect ultrasonic sensor, servo, buzzer, and Arduino.",
        videoKeywords: "Arduino smart door lock servo ultrasonic components",
        duration: "2 min",
        details: [],
      },
      {
        step: 2,
        title: "Wire Ultrasonic Sensor",
        description: "Trig→D9, Echo→D10, VCC→5V, GND→GND.",
        videoKeywords: "HC-SR04 Arduino wiring tutorial",
        duration: "5 min",
        details: [],
      },
      {
        step: 3,
        title: "Wire Servo Motor",
        description: "Signal→D6, VCC→5V, GND→GND.",
        videoKeywords: "SG90 servo motor Arduino wiring control",
        duration: "5 min",
        details: ["Signal (orange) → D6", "VCC (red) → 5V", "GND (brown) → GND"],
      },
      {
        step: 4,
        title: "Wire Buzzer & Upload Code",
        description: "Buzzer→D8. Upload the smart lock code.",
        videoKeywords: "Arduino smart lock code upload servo ultrasonic",
        duration: "10 min",
        details: [],
      },
      {
        step: 5,
        title: "Mount & Test",
        description: "Mount sensor on door frame. Hold hand at 10cm for 3s to unlock.",
        videoKeywords: "Arduino smart door lock test demo servo working",
        duration: "10 min",
        details: [
          "Hold hand steadily at ~10cm → servo rotates to unlock",
          "Remove hand → auto-locks after 5 seconds",
          "Buzzer beeps on lock/unlock",
        ],
      },
    ],
    howItWorks:
      "The ultrasonic sensor continuously measures distance. When an object is held steadily at the unlock distance (10cm ± 3cm) for 3 consecutive seconds, the Arduino commands the servo to rotate from 0° (locked) to 90° (unlocked). The buzzer plays an unlock tone. After 5 seconds with no proximity, the servo returns to 0° (locked) and the buzzer plays a lock tone.",
    circuitDescription:
      "HC-SR04 Trig → D9 | Echo → D10 | Servo Signal → D6 | Buzzer → D8 | VCC → 5V | GND → GND",
    codeSnippet: `// Smart Door Lock with Servo
#include <Servo.h>

Servo lockServo;
const int trigPin = 9;
const int echoPin = 10;
const int buzzerPin = 8;
const int unlockDist = 10; // cm
const int tolerance = 3;
int holdCount = 0;
bool isLocked = true;

long measureDistance() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  return pulseIn(echoPin, HIGH) * 0.034 / 2;
}

void setup() {
  lockServo.attach(6);
  lockServo.write(0); // Locked
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  long dist = measureDistance();
  
  if (abs(dist - unlockDist) <= tolerance) {
    holdCount++;
    if (holdCount >= 30 && isLocked) { // ~3 sec
      lockServo.write(90); // Unlock
      tone(buzzerPin, 1000, 200);
      isLocked = false;
      holdCount = 0;
      Serial.println("🔓 UNLOCKED");
    }
  } else {
    holdCount = 0;
    if (!isLocked && dist > unlockDist + 20) {
      delay(5000);
      lockServo.write(0); // Lock
      tone(buzzerPin, 500, 200);
      isLocked = true;
      Serial.println("🔒 LOCKED");
    }
  }
  delay(100);
}`,
    totalCost: "₹750 approx.",
    featured: false,
  },
];

export function getProjectById(id: string): IoTProject | undefined {
  return projects.find((p) => p.id === id);
}

export function getFeaturedProjects(): IoTProject[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: string): IoTProject[] {
  return projects.filter((p) => p.category === category);
}

export function searchProjects(query: string): IoTProject[] {
  const q = query.toLowerCase();
  return projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q)
  );
}

export const categories = [
  { name: "All", icon: "🌐", count: projects.length },
  {
    name: "Smart Home",
    icon: "🏠",
    count: projects.filter((p) => p.category === "Smart Home").length,
  },
  {
    name: "Environment",
    icon: "🌤️",
    count: projects.filter((p) => p.category === "Environment").length,
  },
  {
    name: "Smart Garden",
    icon: "🌱",
    count: projects.filter((p) => p.category === "Smart Garden").length,
  },
  {
    name: "Smart City",
    icon: "🏙️",
    count: projects.filter((p) => p.category === "Smart City").length,
  },
  {
    name: "Security",
    icon: "🔒",
    count: projects.filter((p) => p.category === "Security").length,
  },
];
