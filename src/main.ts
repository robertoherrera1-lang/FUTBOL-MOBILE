import { platformNativeScript } from '@nativescript/angular';
import { registerElement } from '@nativescript/angular';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { AppModule } from './app/app.module';

registerElement('PullToRefresh', () => PullToRefresh);
platformNativeScript().bootstrapModule(AppModule);
