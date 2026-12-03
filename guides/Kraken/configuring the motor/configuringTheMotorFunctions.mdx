# Configuring the motor

1. new TalonFX(canId, canBus)

Creates the Java object for the controller at that CAN ID on that bus. Your intake uses TunerConstants.kCANBus.

2. motor.getConfigurator()

Gets the object that reads and writes the controller’s settings.

3. configurator.apply(config, timeoutSeconds)

Sends your settings to the controller. Use a full TalonFXConfiguration at startup so the code defines the setup consistently. Fields you leave at defaults in that object are applied as defaults.

4. configurator.apply(configGroup, timeoutSeconds)

Applies one group, such as CurrentLimitsConfigs. Handy when changing just one group. If you need to preserve the other settings within that group, read the group first, change the fields you want, then apply it.

5. configurator.refresh(config)

Reads the controller’s current settings into a config object. Useful for troubleshooting or verifying what’s on the device. A signal’s refresh() reads telemetry instead.

6. motor.setNeutralMode(NeutralModeValue.Brake)

Changes what the motor does at neutral. Brake resists rotation and Coast lets it roll more freely. Set your normal choice in config.MotorOutput.NeutralMode and use this blocking call when you intentionally switch modes. Brake mode alone won’t hold a pivot at a target angle.

7. motor.setPosition(rotations, timeoutSeconds)

Changes the encoder’s reported mechanism position. Use it when you know the mechanism’s physical reference, such as after homing. setPosition(0.0, 0.25) means “call this position zero.” To drive to zero, send a position control request.

8. tryUntilOk(attempts, () -> ...)

Your team’s helper for retrying a startup call that returns a StatusCode. Use it for config writes and required encoder resets. Check the returned status and report the motor and operation if it still fails. For required setup, keep that mechanism idle on failure.