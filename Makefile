
# Build and deploy to Firebase
build:
	npm run build

deploy-firebase: build
	firebase deploy --only hosting:app