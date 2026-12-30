
IMAGE_NAME = photo-sharing-app
CONTAINER_NAME = photo-sharing-app

.PHONY: build run stop logs

build:
	sudo docker build -t $(IMAGE_NAME) .

run:
	sudo docker rm -f $(CONTAINER_NAME) 2>/dev/null || true
	sudo docker run \
		--name $(CONTAINER_NAME) \
		--env-file backend/.env \
		-e MONGODB_URI=mongodb://127.0.0.1:27017/photo_sharing_app \
		-p 5173:5173 \
		-p 5000:5000 \
		-p 27018:27017 \
		-v "$(CURDIR)/backend/src:/app/backend/src" \
		-v "$(CURDIR)/frontend/src:/app/frontend/src" \
		-v "$(CURDIR)/backend/uploads:/app/backend/uploads" \
		-v "$(CURDIR)/docker/mongodb-data:/data/db" \
		$(IMAGE_NAME)

stop:
	sudo docker stop $(CONTAINER_NAME)

logs:
	sudo docker logs -f $(CONTAINER_NAME)
