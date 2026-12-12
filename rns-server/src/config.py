import os

DEFUALT_APP_NAME = "rns_messenger"
DEFAULT_ASPECTS = "server"
DEFAULT_DATABASE_PATH = "rns-messenger.db"
DEFAULT_IDENTITY_PATH = ".messenger_identity"
DEFAULT_TIMEOUT = 5
DEFAULT_PORT = 5000


class Config:
    def __init__(self):
        self.app_name = os.getenv("APP_NAME", DEFUALT_APP_NAME)
        self.database_path = os.getenv("DATABASE_PATH", DEFAULT_DATABASE_PATH)
        self.identity_path = os.getenv("IDENTITY_PATH", DEFAULT_IDENTITY_PATH)
        self.default_timeout = os.getenv("DEFALT_TIMEOUT", DEFAULT_TIMEOUT)
        self.port = os.getenv("PORT", DEFAULT_PORT)
        self.name = os.getenv("USERNAME")
        if not self.name:
            raise RuntimeError("USERNAME required")
        self.aspects = os.getenv("ASPECTS", DEFAULT_ASPECTS).split(',')        
        debug_defined = os.getenv("DEBUG_MODE")
        if debug_defined:
            self.debug = True
        else:
            self.debug = False