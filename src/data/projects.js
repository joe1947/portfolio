// repo: '' keeps the GitHub button disabled. Add a real URL when ready.
export const projects = [
  { title: 'LARS – Load-Assisted Rotary Stabilising System', repo: '',
    overview: 'An IMU-based stabilisation and control system built on Jetson Orin Nano with Python and hardware control components.',
    tech: ['Python', 'Jetson Orin Nano', 'IMU', 'PID', 'PCA9685', 'Linux', 'Serial Communication'],
    points: ['Jetson Orin Nano as the main computing platform.', 'Castor IMU1100 sensor integration.', 'Binary serial data acquisition.', 'CRC-32 packet validation.', 'Mahony sensor fusion algorithm.', 'Yaw, pitch and roll estimation.', 'Gravity-compensated acceleration.', 'IIR smoothing and Butterworth filtering.', 'Linear prediction and Savitzky-Golay filtering.', 'Dual PID control architecture.', 'Anti-windup and output limiting.', 'PCA9685-based PWM control.', 'Multithreaded Python architecture.', 'CSV data logging.'] },
  { title: 'Wearable Health Monitoring Band', repo: '',
    overview: 'A wearable monitoring system designed around nRF52840 for sensor data acquisition and Bluetooth Low Energy communication.',
    tech: ['Embedded C', 'nRF52840', 'Zephyr RTOS', 'BLE', 'I2C', 'SPI'],
    points: ['nRF52840 microcontroller.', 'Zephyr RTOS and nRF Connect SDK.', 'BLE GATT implementation.', 'BLE pairing, authentication and encryption.', 'Temperature monitoring using TMP117.', 'Motion sensing using LSM6DSL.', 'FDC1004 sensor integration.', 'MAX17048 battery monitoring.', 'PCF8563 real-time clock.', 'BLE communication with a companion application.'] },
  { title: 'ESP32 Dual-Fan PID Stabilisation System', repo: '',
    overview: 'A closed-loop control system that holds a seesaw horizontal using two fans as actuators.',
    tech: ['ESP32', 'Embedded C/C++', 'BNO055', 'PID', 'PWM', 'ESC'],
    points: ['ESP32 microcontroller.', 'BNO055 IMU integration and roll-angle measurement.', 'PID controller with proportional, integral and derivative terms.', 'Dual ESC-controlled fans with PWM throttle control.', 'Web-based PID tuning interface.', 'Real-time monitoring and serial debugging.', 'Safety limits and calibration handling.'] },
  { title: 'nRF52840 BLE Sensor Application', repo: '',
    overview: 'A Bluetooth Low Energy application built with the nRF Connect SDK and Zephyr RTOS.',
    tech: ['C', 'nRF52840', 'Zephyr RTOS', 'BLE', 'nRF Connect SDK'],
    points: ['BLE advertising.', 'Custom GATT services.', 'BLE connection management.', 'Notifications.', 'RSSI monitoring.', 'GPIO-based LED control.', 'Peripheral integration.'] },
]
