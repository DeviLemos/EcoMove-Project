class ConfigManager:

    _instance = None

    def __new__(cls):

        if cls._instance is None:

            cls._instance = super().__new__(cls)

            cls._instance.product_service = (
                "http://localhost:8001"
            )

            cls._instance.order_service = (
                "http://localhost:8002"
            )

            cls._instance.payment_service = (
                "http://localhost:8003"
            )

        return cls._instance