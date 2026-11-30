# Reactor class blueprint


class Reactor:
    # Fictional simulation values
    COOLING_TEMP_DROP = 25.0
    COOLING_PRESSURE_DROP = 5.0
    MIN_TEMPERATURE = 250.0
    MIN_PRESSURE = 120.0
    WARNING_TEMP_THRESHOLD = 330.0
    CRITICAL_TEMP_THRESHOLD = 400.0

    def __init__(self, reactor_id: str, name: str, core_temperature: float, pressure: float):
        # Public attributes
        self.reactor_id = reactor_id
        self.name = name
        self.cooling_active = False
        self.is_shutdown = False

        # Protected attribute (convention only)
        self._pressure = float(pressure)
        self._initial_pressure = float(pressure)

        # Private attribute (name mangling)
        self.__core_temperature = float(core_temperature)
        self.__initial_temperature = float(core_temperature)

    # Get private temperature
    def get_temperature(self) -> float:
        return self.__core_temperature

    # Get protected pressure
    def get_pressure(self) -> float:
        return self._pressure

    # Determine fictional status label
    def get_operating_status(self) -> str:
        if self.is_shutdown:
            return "Shutdown"
        if self.__core_temperature >= self.CRITICAL_TEMP_THRESHOLD:
            return "Critical"
        if self.__core_temperature >= self.WARNING_TEMP_THRESHOLD:
            return "Warning"
        return "Normal"

    # Return reactor state snapshot
    def monitor(self) -> dict:
        return {
            "id": self.reactor_id,
            "name": self.name,
            "core_temperature": round(self.get_temperature(), 1),
            "pressure": round(self.get_pressure(), 1),
            "cooling_active": self.cooling_active,
            "is_shutdown": self.is_shutdown,
            "operating_status": self.get_operating_status(),
        }

    # Activate cooling safely
    def activate_cooling(self) -> dict:
        if self.is_shutdown:
            raise ValueError(
                f"{self.name} is shut down. Reset the reactor before activating cooling."
            )

        self.cooling_active = True
        self.__core_temperature = max(
            self.MIN_TEMPERATURE, self.__core_temperature - self.COOLING_TEMP_DROP
        )
        self._pressure = max(
            self.MIN_PRESSURE, self._pressure - self.COOLING_PRESSURE_DROP
        )
        return self.monitor()

    # Trigger emergency shutdown
    def emergency_shutdown(self) -> dict:
        if self.is_shutdown:
            raise ValueError(f"{self.name} is already shut down.")

        self.is_shutdown = True
        self.cooling_active = False
        return self.monitor()

    # Restore initial values
    def reset(self) -> dict:
        self.__core_temperature = self.__initial_temperature
        self._pressure = self._initial_pressure
        self.cooling_active = False
        self.is_shutdown = False
        return self.monitor()
