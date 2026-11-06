import { IoTComponent, IoTProject, SimulatorNode, SimulatorWire } from '@/data/projects';

// Base Arduino board
const arduinoUno: IoTComponent = {
  id: 'arduino-uno',
  name: 'Arduino Uno R3',
  type: 'microcontroller',
  description: 'ATmega328P based microcontroller board with 14 digital I/O pins and 6 analog inputs.',
  image: '/components/arduino-uno.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=arduino+uno+r3', price: '₹449', icon: '🛒' },
    { platform: 'Flipkart', url: 'https://www.flipkart.com/search?q=arduino+uno', price: '₹399', icon: '🛍️' },
  ],
  specs: { Voltage: '5V', Pins: '14 Digital, 6 Analog', Flash: '32 KB' },
};

const esp32Cam: IoTComponent = {
  id: 'esp32-cam',
  name: 'ESP32-CAM AI Vision Board with OV2640',
  type: 'microcontroller',
  description: 'Compact camera module with ESP32 SoC, Wi-Fi, Bluetooth, and OV2640 camera for AI facial & person detection.',
  image: '/components/esp32cam.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=esp32+cam+module', price: '₹599', icon: '🛒' },
    { platform: 'Flipkart', url: 'https://www.flipkart.com/search?q=esp32+cam', price: '₹549', icon: '🛍️' },
  ],
  specs: { Resolution: '2MP OV2640', Wireless: 'Wi-Fi 802.11b/g/n + BT', RAM: '520KB + 4MB PSRAM' },
};

const ledLight: IoTComponent = {
  id: 'high-power-led',
  name: 'High-Power LED Module (10W / 5V Relay Driven)',
  type: 'actuator',
  description: 'Bright illumination module suitable for automated room lighting and porch activation.',
  image: '/components/led.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=led+module+arduino', price: '₹99', icon: '🛒' },
    { platform: 'Flipkart', url: 'https://www.flipkart.com/search?q=5v+led+module', price: '₹89', icon: '🛍️' },
  ],
  specs: { Voltage: '5V', 'Luminous Flux': '350 Lumens', Color: 'Warm White' },
};

const pirMotion: IoTComponent = {
  id: 'pir-sensor',
  name: 'PIR Motion Sensor (HC-SR501)',
  type: 'sensor',
  description: 'Passive Infrared sensor measuring body heat to trigger instant motion detection up to 7m.',
  image: '/components/pir-sensor.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=HC-SR501+PIR+sensor', price: '₹65', icon: '🛒' },
    { platform: 'Flipkart', url: 'https://www.flipkart.com/search?q=pir+motion+sensor', price: '₹59', icon: '🛍️' },
  ],
  specs: { Range: 'Up to 7 meters', Angle: '120° cone', Voltage: '4.5V - 20V' },
};

const ultrasonic: IoTComponent = {
  id: 'ultrasonic-hcsr04',
  name: 'HC-SR04 Ultrasonic Distance Sensor',
  type: 'sensor',
  description: 'Precision sonar distance sensor measuring 2cm to 400cm.',
  image: '/components/ultrasonic.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=HC-SR04+ultrasonic', price: '₹55', icon: '🛒' },
  ],
  specs: { Range: '2cm - 400cm', Accuracy: '0.3cm', Frequency: '40kHz' },
};

const relayModule: IoTComponent = {
  id: 'relay-module',
  name: '5V Optocoupler Relay Module',
  type: 'actuator',
  description: 'Isolates and switches AC mains or DC loads safely with microcontroller logic.',
  image: '/components/relay.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=5v+relay+module', price: '₹60', icon: '🛒' },
  ],
  specs: { Rating: '10A 250VAC / 30VDC', Trigger: '5V Active LOW' },
};

const dht11: IoTComponent = {
  id: 'dht11',
  name: 'DHT11 Climate Sensor',
  type: 'sensor',
  description: 'Digital sensor measuring environmental temperature and humidity.',
  image: '/components/dht11.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=dht11+sensor', price: '₹79', icon: '🛒' },
  ],
  specs: { Temperature: '0-50°C', Humidity: '20-90% RH' },
};

const buzzer: IoTComponent = {
  id: 'buzzer-piezo',
  name: 'Active Piezo Buzzer 5V',
  type: 'actuator',
  description: 'Produces audible audio feedback and alarms when triggered.',
  image: '/components/buzzer.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=piezo+buzzer+5v', price: '₹35', icon: '🛒' },
  ],
  specs: { Sound: '85dB at 10cm', Voltage: '3.5V - 5V' },
};

const servo: IoTComponent = {
  id: 'servo-sg90',
  name: 'SG90 9g Micro Servo Motor',
  type: 'actuator',
  description: 'Rotates from 0 to 180 degrees with precise PWM pulse signals.',
  image: '/components/servo.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=sg90+servo+motor', price: '₹89', icon: '🛒' },
  ],
  specs: { Torque: '1.8 kg/cm', Speed: '0.1s/60 deg' },
};

const breadboardAndWires: IoTComponent = {
  id: 'breadboard-kit',
  name: 'Prototyping Breadboard & 65x Jumper Wires',
  type: 'passive',
  description: 'Essential solderless circuit development kit with Dupont wires.',
  image: '/components/breadboard.svg',
  purchaseLinks: [
    { platform: 'Amazon', url: 'https://www.amazon.in/s?k=breadboard+jumper+wires+kit', price: '₹149', icon: '🛒' },
    { platform: 'Flipkart', url: 'https://www.flipkart.com/search?q=breadboard+kit', price: '₹139', icon: '🛍️' },
  ],
  specs: { TiePoints: '830 Points', Wires: '65 Assorted M-M/M-F' },
};

export function generateProjectFromPrompt(prompt: string): IoTProject {
  const p = prompt.toLowerCase();
  const id = 'ai-' + Math.random().toString(36).substring(2, 9);

  const hasCamera = p.includes('camera') || p.includes('person') || p.includes('vision') || p.includes('face') || p.includes('detect the person');
  const hasLight = p.includes('light') || p.includes('glow') || p.includes('lamp') || p.includes('led') || p.includes('bulb');
  const hasTemp = p.includes('temp') || p.includes('heat') || p.includes('weather') || p.includes('fan') || p.includes('humid');
  const hasDistance = p.includes('distance') || p.includes('ultrasonic') || p.includes('obstacle') || p.includes('proximity');
  const hasAlarm = p.includes('alarm') || p.includes('buzzer') || p.includes('sound') || p.includes('siren');
  const hasServo = p.includes('door') || p.includes('lock') || p.includes('servo') || p.includes('gate') || p.includes('arm');

  const components: IoTComponent[] = [];
  if (hasCamera) {
    components.push(esp32Cam);
    components.push(arduinoUno);
  } else {
    components.push(arduinoUno);
  }

  if (hasCamera || p.includes('motion')) {
    components.push(pirMotion);
  }
  if (hasLight || (!hasTemp && !hasDistance && !hasServo)) {
    components.push(ledLight);
    components.push(relayModule);
  }
  if (hasTemp) {
    components.push(dht11);
  }
  if (hasDistance) {
    components.push(ultrasonic);
  }
  if (hasAlarm || p.includes('alert')) {
    components.push(buzzer);
  }
  if (hasServo) {
    components.push(servo);
  }
  components.push(breadboardAndWires);

  const titleWords = prompt.trim().split(' ').slice(0, 6).join(' ');
  const title = `AI Model: ${titleWords.charAt(0).toUpperCase() + titleWords.slice(1)}...`;

  // Dynamic Nodes
  const nodes: SimulatorNode[] = [
    {
      id: 'mcu-1',
      componentId: hasCamera ? 'esp32-cam' : 'arduino-uno',
      label: hasCamera ? 'ESP32-CAM AI Vision' : 'Arduino Uno R3',
      type: 'microcontroller',
      x: 310,
      y: 190,
      pins: [
        { id: 'p_in', label: hasCamera ? 'GPIO13' : 'D2', type: 'input' },
        { id: 'p_out', label: hasCamera ? 'GPIO4 (Flash/LED)' : 'D13', type: 'output' },
        { id: 'p_5v', label: '5V', type: 'power' },
        { id: 'p_gnd', label: 'GND', type: 'power' },
      ],
      state: { powered: true, running: true, personDetected: false, mode: 'AI-Vision Loop' },
    },
    {
      id: 'sensor-1',
      componentId: hasCamera ? 'pir-sensor' : 'pir-sensor',
      label: hasCamera ? 'Vision Camera & PIR' : 'Motion/Input Sensor',
      type: 'sensor',
      x: 80,
      y: 130,
      pins: [
        { id: 'vcc', label: 'VCC', type: 'power' },
        { id: 'out', label: 'TRIG/OUT', type: 'output' },
        { id: 'gnd', label: 'GND', type: 'power' },
      ],
      state: { detected: false, confidence: 94 },
    },
    {
      id: 'actuator-1',
      componentId: 'high-power-led',
      label: 'Smart Light Module',
      type: 'actuator',
      x: 560,
      y: 140,
      pins: [
        { id: 'anode', label: 'SIGNAL (+)', type: 'input' },
        { id: 'cathode', label: 'GND (-)', type: 'power' },
      ],
      state: { on: false, brightness: 100, color: '#60A5FA' },
    },
  ];

  // Dynamic Wires
  const wires: SimulatorWire[] = [
    {
      id: 'w1',
      from: { nodeId: 'sensor-1', pinId: 'out' },
      to: { nodeId: 'mcu-1', pinId: 'p_in' },
      active: false,
      color: '#10B981',
    },
    {
      id: 'w2',
      from: { nodeId: 'mcu-1', pinId: 'p_out' },
      to: { nodeId: 'actuator-1', pinId: 'anode' },
      active: false,
      color: '#3B82F6',
    },
    {
      id: 'w3',
      from: { nodeId: 'mcu-1', pinId: 'p_5v' },
      to: { nodeId: 'sensor-1', pinId: 'vcc' },
      active: true,
      color: '#EF4444',
    },
    {
      id: 'w4',
      from: { nodeId: 'sensor-1', pinId: 'gnd' },
      to: { nodeId: 'mcu-1', pinId: 'p_gnd' },
      active: true,
      color: '#374151',
    },
    {
      id: 'w5',
      from: { nodeId: 'actuator-1', pinId: 'cathode' },
      to: { nodeId: 'mcu-1', pinId: 'p_gnd' },
      active: true,
      color: '#374151',
    },
  ];

  const codeSnippet = `/*
 * Nervelai AI Generated Project
 * Prompt: "${prompt}"
 * Hardware: ${hasCamera ? 'ESP32-CAM + Arduino' : 'Arduino Uno'}
 */

#define SENSOR_PIN 2      // Trigger input pin
#define RELAY_LIGHT_PIN 13 // High power light controller

bool personDetected = false;
unsigned long lastSeenTime = 0;
const unsigned long HOLD_TIME_MS = 5000; // Keep glowing 5 seconds

void setup() {
  Serial.begin(115200);
  pinMode(SENSOR_PIN, INPUT);
  pinMode(RELAY_LIGHT_PIN, OUTPUT);
  digitalWrite(RELAY_LIGHT_PIN, LOW);
  
  Serial.println("[Nervelai AI] Neural Vision & Sensor Engine Booted");
  Serial.println("[Nervelai AI] Monitoring for person presence...");
}

void loop() {
  int sensorState = digitalRead(SENSOR_PIN);

  if (sensorState == HIGH) {
    if (!personDetected) {
      Serial.println("[AI ALERT] Person recognized in camera field! Switching light ON.");
      personDetected = true;
    }
    digitalWrite(RELAY_LIGHT_PIN, HIGH);
    lastSeenTime = millis();
  } else {
    if (personDetected && (millis() - lastSeenTime > HOLD_TIME_MS)) {
      Serial.println("[AI ALERT] Person left the zone. Switching light OFF.");
      digitalWrite(RELAY_LIGHT_PIN, LOW);
      personDetected = false;
    }
  }
  delay(100);
}`;

  return {
    id,
    title,
    description: `Synthesized IoT model based on: "${prompt}". Designed with neural vision sensing, power driver, and automatic virtual simulation.`,
    longDescription: `This system utilizes an intelligent edge sensor/vision module interfaced with an Arduino microcontroller. When the detection logic validates a human presence within the field of view, it sends a high TTL logic pulse to trigger the illumination relay. The virtual model above simulates real-time actuation, pin routing, and current draw.`,
    difficulty: hasCamera ? 'Intermediate' : 'Beginner',
    duration: '45 mins',
    category: 'Smart Home',
    tags: ['AI Generated', 'Vision', 'Arduino', 'Relay', 'Smart Light'],
    image: '/projects/motion-light.svg',
    components,
    simulatorNodes: nodes,
    simulatorWires: wires,
    steps: [
      {
        step: 1,
        title: 'Unbox & Connect the Microcontroller',
        description: 'Plug your microcontroller board into your computer using the USB cable and verify driver detection.',
        videoKeywords: 'arduino uno setup esp32 camera wiring getting started',
        duration: '5 min',
        details: [
          'Verify COM port is detected in Arduino IDE under Tools > Port',
          'Ensure 5V indicator LED glows steadily on the board',
        ],
      },
      {
        step: 2,
        title: 'Wire the Detection Sensor / Camera Module',
        description: 'Connect power (5V to VCC), ground (GND to GND), and digital signal pin to Pin 2 on the microcontroller.',
        videoKeywords: 'wiring pir sensor arduino person detector camera',
        duration: '10 min',
        details: [
          'Use Male-to-Female Dupont jumper wires',
          'Make sure ground is shared between all peripheral sensors',
        ],
      },
      {
        step: 3,
        title: 'Connect the Relay & High-Power Light',
        description: 'Wire digital pin 13 to the Relay IN terminal. Route the LED light power line through Relay NO (Normally Open).',
        videoKeywords: 'arduino 5v relay light bulb connection tutorial',
        duration: '10 min',
        details: [
          'Connect Relay VCC to 5V and GND to GND',
          'Signal pin 13 switches the internal optocoupler relay with an audible click',
        ],
      },
      {
        step: 4,
        title: 'Flash the Generated C++ Code',
        description: 'Copy the compiled code snippet from the code tab into Arduino IDE and upload to your board.',
        videoKeywords: 'flash code arduino ide compile upload sketch',
        duration: '10 min',
        details: [
          'Set baud rate to 115200 in Serial Monitor',
          'Check the real-time detection logs as you wave in front of the camera/sensor',
        ],
      },
      {
        step: 5,
        title: 'Interactive Verification & Simulation',
        description: 'Test the prototype by walking in front of the camera. The light module should glow instantly!',
        videoKeywords: 'smart motion light working test showcase demo',
        duration: '10 min',
        details: [
          'Verify hold time maintains glow for 5 seconds after departure',
          'Secure all breadboard connections into an enclosure',
        ],
      },
    ],
    howItWorks: `When the camera or sensor perceives an entity, logic signal flips to HIGH (5V). The microcontroller triggers digital pin 13 to energize the relay switch, lighting up the illuminator. Built-in delay timing guarantees the light remains on while human presence persists.`,
    circuitDescription: `Sensor OUT -> Pin D2 | MCU Pin D13 -> Relay IN | Relay COM/NO -> LED (+) | Shared 5V & GND rails on breadboard.`,
    codeSnippet,
    totalCost: '₹980 approx.',
    featured: true,
  };
}
