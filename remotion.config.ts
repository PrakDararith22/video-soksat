import {Config} from '@remotion/cli/config';

// SwiftShader/ANGLE: reliable WebGL rendering on Linux headless CI.
Config.setChromiumOpenGlRenderer('swangle');

// JPEG frames are ~2x faster to encode than PNG and visually lossless at 95.
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
