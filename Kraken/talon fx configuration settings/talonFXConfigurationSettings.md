# TalonFXConfiguration Settings

These settings are fields or builder methods. They take effect when you call apply(...).

Config Groups:

1. MotorOutput

Set positive rotation direction, Brake or Coast, and forward/reverse duty-cycle limits.

2. CurrentLimits

Set stator current limits to constrain motor torque and supply current limits to constrain current drawn from the power system.

3. Voltage

Set forward/reverse voltage limits for voltage-based requests such as VoltageOut. For your intake roller, these are the relevant output caps.

4. Feedback

Select the sensor and configure gearing. For example, with the built-in rotor sensor and a 10:1 reduction, SensorToMechanismRatio = 10.0 makes ten rotor turns report as one mechanism turn.

5. Slot0, Slot1, Slot2

Store PID and feedforward gains for closed-loop requests. Your PositionVoltage pivot uses a gain slot. Your open-loop VoltageOut roller can run without tuning one.

6. MotionMagic

Set cruise velocity, acceleration, and optional jerk limits for a profiled move. Use a Motion Magic request to use those settings.

7. HardwareLimitSwitch

Configure physical switches that prevent further motion in the corresponding direction.

8. SoftwareLimitSwitch

Set travel limits based on reported position. For a pivot, verify the sensor direction, gearing, and position reference before relying on these limits.

9. OpenLoopRamps, ClosedLoopRamps

Limit how quickly output changes. Pick the group and output type that match the control request you’re using.

10. Audio

Set boot/config beep behavior and whether CTRE music requests can play while disabled.