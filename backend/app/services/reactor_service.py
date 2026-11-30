from app.models.reactor import Reactor

# Store reactor objects in a dictionary using their ID as the key
reactors = {
    "alpha": Reactor(
        reactor_id="alpha",
        name="Reactor Alpha",
        core_temperature=310.0,
        pressure=150.0,
    ),
    "beta": Reactor(
        reactor_id="beta",
        name="Reactor Beta",
        core_temperature=355.0,
        pressure=168.0,
    ),
    "gamma": Reactor(
        reactor_id="gamma",
        name="Reactor Gamma",
        core_temperature=415.0,
        pressure=192.0,
    ),
}


# Find a reactor by its ID; return None if it is not found
def find_reactor(reactor_id):
    if reactor_id in reactors:
        return reactors[reactor_id]
    return None


# Collect and return the current status dictionary for every reactor
def get_all_reactors():
    all_statuses = []
    for reactor in reactors.values():
        status = reactor.monitor()
        all_statuses.append(status)
    return all_statuses


# Find the reactor and call the given method name on it (such as "monitor" or "reset")
def run_reactor_action(reactor_id, action_name):
    reactor = find_reactor(reactor_id)
    if reactor is None:
        return None

    method = getattr(reactor, action_name)
    return method()


# Get the current status of one reactor by ID
def get_reactor_by_id(reactor_id):
    return run_reactor_action(reactor_id, "monitor")


# Turn on cooling for a reactor by ID
def cool_reactor(reactor_id):
    return run_reactor_action(reactor_id, "activate_cooling")


# Trigger an emergency shutdown for a reactor by ID
def emergency_shutdown_reactor(reactor_id):
    return run_reactor_action(reactor_id, "emergency_shutdown")


# Reset a reactor back to its normal state by ID
def reset_reactor(reactor_id):
    return run_reactor_action(reactor_id, "reset")